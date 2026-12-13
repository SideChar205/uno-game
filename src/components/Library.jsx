// The card library: every card of every mode, front and back, with how many copies the deck holds.
// Open it from the start screen ("Card library") or at /?library=1 (add &mode=liar to open a mode).
import { useMemo, useState } from 'react'
import Card from './Card.jsx'
import { MODES, defaultSettings } from '../game/modes.js'
import { COLORS, DARK_COLORS, label, meta } from '../game/deck.js'
import { backImageFor } from '../game/cardImages.js'

const ORDER = [...COLORS, ...DARK_COLORS, 'wild']

// the unique faces of a mode's deck, with how many copies there are: [{ color, value, liar, side, count }]
function facesOf(modeKey) {
  const map = new Map()
  const add = (f, side, liar) => {
    const key = `${side}|${f.color}|${f.value}|${liar ? 1 : 0}`
    const e = map.get(key)
    if (e) e.count++
    else map.set(key, { color: f.color, value: f.value, liar: !!liar, side, count: 1 })
  }
  for (const c of MODES[modeKey].deck()) {
    if (c.faces) {
      add(c.faces.light, 'light')
      add(c.faces.dark, 'dark')
    } else add(c, 'light', c.liar)
  }
  return [...map.values()]
}

export default function Library() {
  const q = new URLSearchParams(location.search)
  const [zoom, setZoom] = useState(null)
  const [mode, setMode] = useState(MODES[q.get('mode')] ? q.get('mode') : 'classic')
  const m = MODES[mode]
  const rules = useMemo(() => m.rules(defaultSettings(mode)), [m, mode])
  const faces = useMemo(() => facesOf(mode), [mode])
  const backImg = backImageFor(mode)
  const total = faces.filter((f) => f.side === 'light').reduce((n, f) => n + f.count, 0)

  // sections: by side (Flip has two), then colour
  const sides = [...new Set(faces.map((f) => f.side))]
  return (
    <div className={`library theme-${mode}${backImg ? ' has-back-img' : ''}`} style={backImg ? { '--back-img': `url(${backImg})` } : undefined}>
      <header className="lib-head">
        <a className="lib-back" href="/">← Back</a>
        <h1>Card library</h1>
        <div className="seg lib-modes">
          {Object.entries(MODES).map(([k, v]) => (
            <button key={k} className={k === mode ? 'on' : ''} onClick={() => setMode(k)}>
              {v.name}
            </button>
          ))}
        </div>
      </header>

      <p className="lib-sub">
        <strong>{m.name}</strong>: {m.deckSize} cards in the deck{sides.length > 1 ? ' (each card has a Light and a Dark side)' : ''}. {faces.length} different faces below; ×N is how many copies the deck holds.
      </p>

      <section className="lib-section">
        <h2>Card back</h2>
        <div className="lib-grid">
          <figure>
            <Card card={{ id: -1, color: 'wild', value: 'wild' }} faceDown rules={rules} />
            <figcaption>Back</figcaption>
          </figure>
        </div>
      </section>

      {sides.map((side) => (
        <section className="lib-section" key={side}>
          <h2>{sides.length > 1 ? (side === 'light' ? 'Light side' : 'Dark side') : 'Cards'}</h2>
          {ORDER.filter((c) => faces.some((f) => f.side === side && f.color === c)).map((color) => (
            <div className="lib-group" key={color}>
              <h3>{color === 'wild' ? 'Wild' : color[0].toUpperCase() + color.slice(1)}</h3>
              <div className="lib-grid">
                {faces
                  .filter((f) => f.side === side && f.color === color)
                  .map((f) => (
                    <figure key={`${f.value}${f.liar}`}>
                      <div className="lib-card" onClick={() => setZoom(f)} style={{ cursor: 'zoom-in' }}>
                        <Card card={{ id: 0, color: f.color, value: f.value, ...(f.liar ? { liar: true } : {}) }} side={f.side} rules={rules} />
                        <span className="lib-count">×{f.count}</span>
                      </div>
                      <figcaption>
                        {label(f)}
                        {f.liar && <em> · Liar's Card</em>}
                        <small>{meta(f.value).text}</small>
                      </figcaption>
                    </figure>
                  ))}
              </div>
            </div>
          ))}
        </section>
      ))}
      {zoom && (
        <div className="lib-zoom" onClick={() => setZoom(null)}>
          <div className="lib-zoom-card">
            <Card card={{ id: 0, color: zoom.color, value: zoom.value, ...(zoom.liar ? { liar: true } : {}) }} side={zoom.side} rules={rules} />
          </div>
          <p>{label(zoom)}{zoom.liar && " · Liar's Card"} (click anywhere to close)</p>
        </div>
      )}
    </div>
  )
}
