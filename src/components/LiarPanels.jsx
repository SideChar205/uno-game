import { useEffect } from 'react'
import { COLORS, label, meta } from '../game/deck.js'
import { sameFace } from '../game/rules.js'
import Card from './Card.jsx'
import Avatar from './Avatar.jsx'

// The screens for Liar's UNO: saying what a face-down card is, challenging it, and the Wild Liar's Challenge.

const SHORT = { skip: 'Skip', reverse: 'Reverse', draw2: '+2' }
const short = (v) => SHORT[v] ?? v
const cap = (c) => c[0].toUpperCase() + c.slice(1)

// ---------- Saying what the face-down card is ----------
// options: everything that may be claimed (see claimOptions in rules.js)   card: the card being played
// onPick(claim, color): a Wild Draw 4 claim also comes with the color you pick
export function ClaimPicker({ options, card, onPick, onCancel }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onCancel?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const truth = options.find((o) => sameFace(o, card)) // saying what it really is (only possible if that card could be played)
  const byColor = COLORS.map((color) => ({ color, items: options.filter((o) => o.color === color) })).filter((g) => g.items.length)

  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal pop claim-picker" onClick={(e) => e.stopPropagation()}>
        <small className="kicker">Liar's Card</small>
        <h2>Play it face down: what do you say it is?</h2>
        <p className="muted small claim-hint">
          {truth ? (
            <>It really is <b>{label(card)}</b>, so you can tell the truth. Or bluff.</>
          ) : (
            <>It's a <b>{label(card)}</b>, which doesn't fit the pile. Pick something believable to say.</>
          )}
        </p>
        <div className="claim-groups">
          {byColor.map((g) => (
            <div key={g.color} className={`claim-row ${g.color}`}>
              <span className="claim-color">{cap(g.color)}</span>
              <div className="claim-chips">
                {g.items.map((o) => (
                  <button key={o.value} className={`claim-chip ${g.color}${truth && sameFace(o, truth) ? ' truth' : ''}`} onClick={() => onPick(o)}>
                    {short(o.value)}
                    {truth && sameFace(o, truth) && <small>true</small>}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {options.some((o) => o.value === 'wild4') && (
            <div className="claim-row wild">
              <span className="claim-color">Wild +4</span>
              <div className="claim-chips">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    className={`claim-chip ${color}${card.value === 'wild4' ? ' truth' : ''}`}
                    title={`Say it's a Wild Draw 4 and pick ${color}`}
                    onClick={() => onPick({ color: 'wild', value: 'wild4' }, color)}
                  >
                    +4 → {color}
                    {card.value === 'wild4' && <small>true</small>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}

// ---------- A face-down card is waiting: challenge it or let it stand ----------
export function ClaimBar({ game, viewer, dispatch }) {
  const c = game.claim
  const players = game.players
  const claimer = players[c.by]
  const me = players[viewer]
  const decider = viewer === game.current && !me.isBot
  const canCall = viewer !== c.by && !me.out
  return (
    <div className="liar-dock" role="status" aria-live="polite">
      <div className="liar-line">
        <strong>{claimer.name}</strong> played a card face down and says:
        <span className={`say-chip ${c.claim.color}`}>
          {label(c.claim)}
          {c.color ? ` (${c.color})` : ''}
        </span>
      </div>
      {decider ? (
        <div className="row">
          <button className="btn liar-call" onClick={() => dispatch({ type: 'CHALLENGE', player: viewer })}>Liar!</button>
          <button className="btn-ghost" onClick={() => dispatch({ type: 'ACCEPT', player: viewer })}>Accept</button>
        </div>
      ) : (
        <div className="row">
          <span className="muted small">
            {viewer === c.by ? `${players[game.current].name} is deciding…` : `${players[game.current].name} decides`}
          </span>
          {canCall && <button className="btn-ghost liar-call-small" onClick={() => dispatch({ type: 'CHALLENGE', player: viewer })}>Call Liar!</button>}
        </div>
      )}
    </div>
  )
}

// ---------- Wild Liar's Challenge ----------

// You put a card face down and say it is the called color
export function WlcSubmit({ color, hand, onPick }) {
  return (
    <div className="overlay">
      <div className="modal pop claim-picker">
        <small className="kicker">Wild Liar's Challenge</small>
        <h2>Put a card face down</h2>
        <p className="muted small claim-hint">
          You say it's a <b className={`txt-${color}`}>{color}</b> card. Wild cards don't count. No {color} card? Bluff with anything.
        </p>
        <div className="wlc-hand">
          {hand.map((c) => (
            <button key={c.id} type="button" className={`wlc-card${!meta(c.value).wild && c.color === color ? ' honest' : ''}`} onClick={() => onPick(c)}>
              <Card card={c} rules={{ liar: true }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Who has put a card down, and (when it's your turn to challenge) who you want to challenge
export function WlcPanel({ game, viewer, dispatch }) {
  const w = game.wlc
  const players = game.players
  const by = players[w.by]
  const mine = viewer === w.by && !by.isBot
  return (
    <div className="liar-dock wlc-dock" role="status" aria-live="polite">
      <div className="liar-line">
        <strong>{by.name}</strong>'s Wild Liar's Challenge: everyone puts a <span className={`say-chip ${w.color}`}>{w.color}</span> card face down
      </div>
      <ul className="wlc-list">
        {w.order.map((i) => {
          const p = players[i]
          const shown = w.revealed[i]
          const down = w.cards[i]
          const waiting = w.phase === 'submit' && !down
          return (
            <li key={i} className={shown ? (shown.honest ? 'honest' : 'liar') : ''}>
              <Avatar player={p} index={i} size={34} />
              <span className="wlc-name">{p.name}</span>
              <span className="wlc-state">
                {shown ? (
                  <>
                    <span className="wlc-mini"><Card card={shown.card} rules={{}} /></span>
                    {shown.honest ? 'Honest' : 'Liar!'}
                  </>
                ) : waiting ? (
                  'choosing…'
                ) : down ? (
                  <span className="wlc-mini"><Card faceDown /></span>
                ) : (
                  'under'
                )}
              </span>
              {mine && w.phase === 'challenge' && w.remaining.includes(i) && (
                <button className="btn-ghost liar-call-small" onClick={() => dispatch({ type: 'WLC_CHALLENGE', target: i })}>Challenge</button>
              )}
            </li>
          )
        })}
      </ul>
      {w.phase === 'challenge' &&
        (mine ? (
          <div className="row">
            <button className="btn-ghost" onClick={() => dispatch({ type: 'WLC_STOP' })}>Stop: the rest go under</button>
          </div>
        ) : (
          <span className="muted small">{by.name} is deciding who to challenge…</span>
        ))}
    </div>
  )
}
