// Computer players: each function returns the action a bot wants to take
import { meta, face, otherSide } from './deck.js'
import { canPlay, canJumpIn, canCallUno, choicesNeeded, needsFlex, faceOf, colorsFor, activePlayers, freeDraw, claimOptions, honestClaim } from './rules.js'

const pickOne = (list) => list[Math.floor(Math.random() * list.length)]

// ---------- Liar's UNO ----------

// what a bot says a face-down card is: the truth if that is allowed, otherwise a believable lie (usually a plain number)
function botClaim(s, card) {
  const honest = honestClaim(s, card)
  if (honest) return honest
  const options = claimOptions(s)
  const numbers = options.filter((o) => /^d$/.test(o.value) && o.color === s.currentColor)
  return pickOne(numbers.length ? numbers : options)
}

// the player after a face-down card decides: accept it, or call "Liar!"
function botDecide(s) {
  const me = s.current
  const c = s.claim
  const copies = s.players[me].hand.filter((h) => h.color === c.claim.color && h.value === c.claim.value).length
  const total = c.claim.value === 'wild4' ? 4 : 2 // how many of that card exist in the deck
  let p = 0.18 + copies * 0.3
  if (copies >= total) p = 0.95 // the bot holds every copy: it can't be true
  if (s.players[c.by].hand.length <= 1) p += 0.35 // about to win
  if (c.claim.value === 'wild4') p += 0.1
  return { type: Math.random() < Math.min(p, 0.95) ? 'CHALLENGE' : 'ACCEPT', player: me }
}

// a bot puts a card face down for a Wild Liar's Challenge: a real card of that color if it has one, otherwise a lie
export function botWlcSubmit(s, index) {
  const hand = s.players[index].hand
  const color = s.wlc.color
  const honest = hand.filter((c) => !meta(c.value).wild && c.color === color)
  const plainCards = hand.filter((c) => !meta(c.value).wild)
  return { type: 'WLC_SUBMIT', player: index, cardId: pickOne(honest.length ? honest : plainCards.length ? plainCards : hand).id }
}

// the player of a Wild Liar's Challenge decides who to challenge
function botWlcChallenge(s) {
  const w = s.wlc
  if (Math.random() < 0.2) return { type: 'WLC_STOP' }
  return { type: 'WLC_CHALLENGE', target: pickOne(w.remaining) }
}

// lower = played first: attack cards, then numbers, wilds saved for last
function priority(s, card) {
  const f = faceOf(s, card)
  const m = meta(f.value)
  if (m.wild) return m.draw || m.roulette || m.drawColor || m.hitFire || m.allHit ? 6 : 5
  if (m.draw || m.hits) return 0
  if (m.skip || m.skipAll || m.discardAll) return 1
  if (m.reverse || m.trade || m.flip) return 2
  return 3 + (card.flex ? 0.5 : 0) // keep flex cards a little longer
}

// the color the bot holds the most of (on the given side)
function favoriteColor(s, hand, side = s.side, skipId) {
  const palette = colorsFor(side)
  const counts = Object.fromEntries(palette.map((c) => [c, 0]))
  for (const c of hand) {
    const col = face(c, side).color
    if (c.id !== skipId && col in counts) counts[col]++
  }
  const random = palette[Math.floor(Math.random() * palette.length)]
  return palette.reduce((best, c) => (counts[c] > counts[best] ? c : best), random)
}

// the extra choices a card needs: color, swap target, flex
export function botChoices(s, card, playerIndex) {
  const me = s.players[playerIndex]
  const claim = s.rules.liar && card.liar ? botClaim(s, card) : null
  const need = choicesNeeded(card, s, claim)
  const out = {}
  if (claim) out.claim = claim
  if (need.color) {
    const flips = meta((claim ?? faceOf(s, card)).value).flip
    out.color = favoriteColor(s, me.hand, flips ? otherSide(s.side) : s.side, card.id)
  }
  if (need.target) {
    // swap with whoever has the fewest cards
    out.target = activePlayers(s)
      .filter((i) => i !== playerIndex)
      .sort((a, b) => s.players[a].hand.length - s.players[b].hand.length)[0]
  }
  if (s.rules.flex && card.flex && me.power && needsFlex(card, s)) out.flex = true
  return out
}

export function botMove(s) {
  const me = s.players[s.current]
  if (s.claim) return botDecide(s)
  if (s.wlc) return s.wlc.phase === 'challenge' ? botWlcChallenge(s) : { type: 'NOOP' } // others are still putting their cards down
  if (s.roulette) return { type: 'ROULETTE', color: favoriteColor(s, me.hand) }
  // about to go down to one card: call UNO first... about 1 time in 5 the bot forgets (fixed per turn, so retries don't help)
  if (!s.saidUno && canCallUno(s, s.current) && !botForgetsUno(s)) return { type: 'CALL_UNO', player: s.current }

  let options = me.hand.filter((c) => canPlay(c, s, me))
  if (s.drawnCardId !== null && !freeDraw(s)) options = options.filter((c) => c.id === s.drawnCardId)
  if (options.length === 0) return s.drawnCardId !== null ? { type: 'PASS' } : { type: 'DRAW' }

  if (s.rules.liar) {
    // face-up cards and true Liar's Cards are safe; with nothing honest to play, a bot usually bluffs (or draws)
    const honest = options.filter((c) => !c.liar || honestClaim(s, c))
    const pool = honest.length ? honest : Math.random() < 0.65 ? options : []
    if (pool.length === 0) return s.drawnCardId !== null ? { type: 'PASS' } : { type: 'DRAW' }
    options = pool
  }

  options.sort((a, b) => priority(s, a) - priority(s, b) + (a.liar ? 0.2 : 0) - (b.liar ? 0.2 : 0))
  const card = options[0]
  return { type: 'PLAY', cardId: card.id, ...botChoices(s, card, s.current) }
}

// Jump-in: does any bot (other than the current player) hold the exact top card?
export function botJumpIn(s) {
  for (const i of activePlayers(s)) {
    const p = s.players[i]
    if (!p.isBot || i === s.current) continue
    const card = p.hand.find((c) => canJumpIn(c, s, i))
    if (card) return { type: 'JUMP', player: i, cardId: card.id, ...botChoices(s, card, i) }
  }
  return null
}

// ~20% of turns, a bot forgets to call UNO (a fixed pick per turn and seat)
function botForgetsUno(s) {
  return (s.turn * 37 + s.current * 11) % 10 < 2
}

// a bot that isn't the forgetful player tries to catch them. Returns { player, delay } or null.
export function botCatch(s) {
  const c = s.unoCatch
  if (!c) return null
  const bots = activePlayers(s).filter((i) => i !== c.player && s.players[i].isBot)
  if (!bots.length) return null
  // human-like reaction: 1.5 to 5.5 seconds, so a quick human can win the race (and bots sometimes miss it)
  return { player: bots[Math.floor(Math.random() * bots.length)], delay: 1500 + Math.random() * 4000 }
}
