import { useId } from 'react'
import NmDiscardArt from './NmDiscardArt.jsx'
import { label, face as faceOf, meta, specialOf } from '../game/deck.js'
import { cardImage } from '../game/cardImages.js'

// The Liar's UNO reverse arrow (one fat arrow; the second is the same turned half a way round). The No Mercy +4 Reverse uses it too.
const REV_ARROW = 'M14 2 L22.7 11.5 H18.2 V16 L19.5 24.3 H14 Q10.9 24.3 10.9 21 V11.5 H6.8 Z'
const FOUR = ['#e5383b', '#2f6fe4', '#f2b705', '#22a45d']
const FLEX_HEX = { red: '#e5383b', yellow: '#f2b705', green: '#22a45d', blue: '#2f6fe4' }

// Drawn icons for action cards (they use currentColor, so they match the card)
function Icon({ name, small }) {
  const uid = `bc${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const common = { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': true, style: { overflow: 'visible' } }
  const sw = small ? 5 : 4.5
  const K = '#0a0a0f'
  switch (name) {
    case 'nm-reverse': {
      // No Mercy: one big white circular arrow with a black outline
      const arc = 'M33 20 A13 13 0 1 1 26.95 9.01'
      const head = '29.67,3.01 32.44,12.48 22.73,13.99'
      return (
        <svg {...common} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={arc} stroke={K} strokeWidth={sw + 4} />
          <polygon points={head} fill={K} stroke={K} strokeWidth="4" />
          <path d={arc} stroke="#fff" strokeWidth={sw} />
          <polygon points={head} fill="#fff" stroke="#fff" strokeWidth="1" />
        </svg>
      )
    }
    case 'nm-rot':
      // small plain white circular arrow for the 0 mark (the corner's own outline filter draws the black edge)
      return (
        <svg {...common} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M33 20 A13 13 0 1 1 26.95 9.01" stroke="#fff" strokeWidth="5.5" />
          <polygon points="29.67,3.01 32.44,12.48 22.73,13.99" fill="#fff" stroke="#fff" strokeWidth="1" />
        </svg>
      )
    case 'cl-cards': {
      // Classic Wild Draw Four: four upright cards with a dark 3D edge (from the photo)
      const cards = [
        ['#f2c81d', 22, -2, 13, 22, 2],
        ['#1f6cb5', 5, 4, 13, 25, -2],
        ['#6aaa3c', 3, 21, 13, 17, 0],
        ['#c1202e', 22, 17, 13, 20, 3],
      ]
      return (
        <svg {...common}>
          {cards.map(([c, x, y, w, h, r]) => (
            <g key={c} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
              <rect x={x + 1.3} y={y + 1.6} width={w} height={h} rx="2.4" fill={K} />
              <rect x={x} y={y} width={w} height={h} rx="2.4" fill={c} stroke={K} strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      )
    }
    case 'nm-pile6':
    case 'nm-pile10': {
      // No Mercy +6 / +10: a messy pile of coloured cards (the +10 has two blank white ones)
      const Y = '#f7c70f', B = '#1d6fd6', R = '#d11d28', G = '#2b9a3e', W = '#fff'
      const six = [[6, 3, -10, Y, 13, 18], [19, 2, 12, B, 13, 18], [3, 14, -6, R, 13, 18], [21, 14, 8, G, 13, 18], [12, 20, -4, B, 13, 18], [12, 9, 4, R, 13, 18]]
      const ten = [[2, 3, -8, Y, 10, 14], [13, 1, 6, B, 10, 14], [25, 3, 10, G, 10, 14], [2, 14, -6, R, 10, 14], [12, 12, 4, W, 10, 14], [23, 13, -8, R, 10, 14], [29, 14, 12, G, 10, 14], [5, 25, -4, B, 10, 14], [16, 24, 6, W, 10, 14], [27, 25, -10, Y, 10, 14]]
      return (
        <svg {...common}>
          {(name === 'nm-pile6' ? six : ten).map(([x, y, r, c, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="2.2" transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} fill={c} stroke={K} strokeWidth="1.8" />
          ))}
        </svg>
      )
    }
    case 'nm-roulette': {
      // No Mercy Colour Roulette: four sad little cards, wider than tall, piled up (yellow on top, green in front)
      const face = (x, y, w, h) => (
        <>
          <circle cx={x + w * 0.32} cy={y + h * 0.4} r="1.25" fill={K} />
          <circle cx={x + w * 0.68} cy={y + h * 0.4} r="1.25" fill={K} />
          <path d={`M${x + w * 0.26} ${y + h * 0.82} Q${x + w * 0.5} ${y + h * 0.5} ${x + w * 0.74} ${y + h * 0.82}`} fill="none" stroke={K} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
      return (
        <svg {...common}>
          <g transform="rotate(-3 20 20)">
            <path d="M12 3.5 Q12 2.5 13 2.5 H26 Q27 2.5 27 3.5 L28 15 H11 Z" fill="#f7c70f" stroke={K} strokeWidth="1.5" strokeLinejoin="round" />
            {face(11, 2.5, 17, 12.5)}
          </g>
          <g transform="rotate(-6 11 19)">
            <rect x="2" y="12.5" width="17" height="13" rx="3" fill="#d11d28" stroke={K} strokeWidth="1.5" />
            {face(2, 12.5, 17, 13)}
          </g>
          <g transform="rotate(5 29 19)">
            <rect x="20" y="12.5" width="17" height="13" rx="3" fill="#1d6fd6" stroke={K} strokeWidth="1.5" />
            {face(20, 12.5, 17, 13)}
          </g>
          <g transform="rotate(-2 20 29)">
            <path d="M10.5 22.5 H29.5 V31 Q29.5 33.5 27 33.5 Q26 36.5 23.5 35 Q22 37.5 19.5 35.5 Q17 37 15.5 34.5 Q10.5 34.5 10.5 31 Z" fill="#2b9a3e" stroke={K} strokeWidth="1.5" strokeLinejoin="round" />
            {face(10.5, 22.5, 19, 12)}
          </g>
        </svg>
      )
    }
    case 'nm-discard': {
      // No Mercy Discard All (positions measured from the green photo): a fan of slim white cards stepping up to the right,
      // a thin arrow down to a slanted pile of cards
      const fan = [[14.5, 16.2, 7.2, 14, -24], [19.6, 14.6, 7.2, 14, -10], [25, 12.8, 7.2, 14, 1], [30.8, 11.6, 8.2, 15, 12]]
      return (
        <svg viewBox="0 0 40 42" width="100%" height="100%" aria-hidden style={{ overflow: 'visible' }}>
          {fan.map(([cx, cy, w, h, r], i) => (
            <rect key={i} x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx="1.5" transform={`rotate(${r} ${cx} ${cy})`} fill="#fff" stroke={K} strokeWidth="1" />
          ))}
          <path d="M27.6 19.6 Q27.8 24.4 23.2 26.6" fill="none" stroke={K} strokeWidth="1.3" strokeLinecap="round" />
          <polygon points="21,27.6 24.6,24.8 25.4,28.8" fill={K} stroke={K} strokeWidth=".5" strokeLinejoin="round" />
          {[5.2, 3.9, 2.6, 1.3].map((d, i) => (
            <rect key={i} x="3.9" y={34.4 + d} width="15.4" height="1.7" rx=".7" fill="#fff" stroke={K} strokeWidth=".9" />
          ))}
          <polygon points="4.9,28.4 19,28 19.4,35.6 3.8,36" fill="#fff" stroke={K} strokeWidth="1.1" strokeLinejoin="round" />
        </svg>
      )
    }
    case 'nm-discard-mini': {
      // the small corner mark: a fan of four cards and an arrow
      const cards = [[7, 16, -52], [10.8, 13, -32], [14.8, 11.4, -14], [19, 10.8, 4]]
      return (
        <svg viewBox="0 0 40 25" width="100%" height="100%" aria-hidden style={{ overflow: 'visible' }}>
          {cards.map(([cx, cy, r], i) => (
            <rect key={i} x={cx - 4.1} y={cy - 6.2} width="8.2" height="12.4" rx="1.4" transform={`rotate(${r} ${cx} ${cy})`} fill="#fff" stroke={K} strokeWidth=".9" />
          ))}
          <path d="M20 8 Q27 3 33.4 6.8" fill="none" stroke={K} strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="38,9.6 32.2,5 32.8,12.2" fill={K} stroke={K} strokeWidth=".6" strokeLinejoin="round" />
        </svg>
      )
    }
    case 'nm-rev2':
      // No Mercy Reverse: the classic pair of fat arrows (the circular arrow is Skip Everyone)
      return (
        <svg {...common}>
          <g transform="translate(20 20) scale(1.12) translate(-19.6 -20) rotate(55 19.6 20)" fill="#fff" stroke={K} strokeWidth="2.4" strokeLinejoin="round" paintOrder="stroke">
            <path d={REV_ARROW} />
            <path d={REV_ARROW} transform="rotate(180 19.6 20)" />
          </g>
        </svg>
      )
    case 'nm-skip':
      return (
        <svg {...common} fill="none" strokeLinecap="round">
          <circle cx="20" cy="20" r="12.5" stroke={K} strokeWidth={sw + 4} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke={K} strokeWidth={sw + 4} />
          <circle cx="20" cy="20" r="12.5" stroke="#fff" strokeWidth={sw} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke="#fff" strokeWidth={sw} />
        </svg>
      )
    case 'nm-cards2':
      return (
        <svg {...common}>
          <rect x="16.5" y="4" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" paintOrder="stroke" />
          <rect x="8.5" y="13" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" paintOrder="stroke" />
        </svg>
      )
    case 'nm-swap': {
      // small S-shaped double arrow (the +4 Reverse corner mark): the big arrow pair, drawn tiny
      return (
        <svg {...common}>
          <g transform="translate(20 20) scale(1.12) translate(-19.6 -20) rotate(55 19.6 20)" fill="#fff" stroke={K} strokeWidth="1.3" strokeLinejoin="round">
            <path d={REV_ARROW} />
            <path d={REV_ARROW} transform="rotate(180 19.6 20)" />
          </g>
        </svg>
      )
    }
    case 'nm-wildrev4': {
      // four upright cards with a thick dark edge and a chunky white arrow pair over them (traced from the photo)
      const cards = [
        ['#f7c70f', 22, -2, 13, 22, 2],
        ['#1d6fd6', 5, 4, 13, 25, -2],
        ['#2b9a3e', 3, 21, 13, 17, 0],
        ['#d11d28', 22, 17, 13, 20, 3],
      ]
      return (
        <svg {...common}>
          {cards.map(([c, x, y, w, h, r]) => (
            <g key={c} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
              <rect x={x + 1.3} y={y + 1.6} width={w} height={h} rx="2.4" fill={K} />
              <rect x={x} y={y} width={w} height={h} rx="2.4" fill={c} stroke={K} strokeWidth="1.5" />
            </g>
          ))}
          <g transform="translate(20 21) scale(1.02) translate(-19.6 -20) rotate(55 19.6 20)" fill="#fff" stroke={K} strokeWidth="2.4" strokeLinejoin="round" paintOrder="stroke">
            <path d={REV_ARROW} />
            <path d={REV_ARROW} transform="rotate(180 19.6 20)" />
          </g>
        </svg>
      )
    }
    case 'nm-pile6':
    case 'nm-pile10': {
      // No Mercy +6 / +10: a messy pile of coloured cards (the +10 has two blank white ones)
      const Y = '#f7c70f', B = '#1d6fd6', R = '#d11d28', G = '#2b9a3e', W = '#fff'
      const six = [[6, 3, -10, Y, 13, 18], [19, 2, 12, B, 13, 18], [3, 14, -6, R, 13, 18], [21, 14, 8, G, 13, 18], [12, 20, -4, B, 13, 18], [12, 9, 4, R, 13, 18]]
      const ten = [[2, 3, -8, Y, 10, 14], [13, 1, 6, B, 10, 14], [25, 3, 10, G, 10, 14], [2, 14, -6, R, 10, 14], [12, 12, 4, W, 10, 14], [23, 13, -8, R, 10, 14], [29, 14, 12, G, 10, 14], [5, 25, -4, B, 10, 14], [16, 24, 6, W, 10, 14], [27, 25, -10, Y, 10, 14]]
      return (
        <svg {...common}>
          {(name === 'nm-pile6' ? six : ten).map(([x, y, r, c, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="2.2" transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} fill={c} stroke={K} strokeWidth="1.8" />
          ))}
        </svg>
      )
    }
    case 'nm-roulette': {
      // No Mercy Colour Roulette: four sad little cards, wider than tall, piled up (yellow on top, green in front)
      const face = (x, y, w, h) => (
        <>
          <circle cx={x + w * 0.32} cy={y + h * 0.4} r="1.25" fill={K} />
          <circle cx={x + w * 0.68} cy={y + h * 0.4} r="1.25" fill={K} />
          <path d={`M${x + w * 0.26} ${y + h * 0.82} Q${x + w * 0.5} ${y + h * 0.5} ${x + w * 0.74} ${y + h * 0.82}`} fill="none" stroke={K} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
      return (
        <svg {...common}>
          <g transform="rotate(-3 20 20)">
            <path d="M12 3.5 Q12 2.5 13 2.5 H26 Q27 2.5 27 3.5 L28 15 H11 Z" fill="#f7c70f" stroke={K} strokeWidth="1.5" strokeLinejoin="round" />
            {face(11, 2.5, 17, 12.5)}
          </g>
          <g transform="rotate(-6 11 19)">
            <rect x="2" y="12.5" width="17" height="13" rx="3" fill="#d11d28" stroke={K} strokeWidth="1.5" />
            {face(2, 12.5, 17, 13)}
          </g>
          <g transform="rotate(5 29 19)">
            <rect x="20" y="12.5" width="17" height="13" rx="3" fill="#1d6fd6" stroke={K} strokeWidth="1.5" />
            {face(20, 12.5, 17, 13)}
          </g>
          <g transform="rotate(-2 20 29)">
            <path d="M10.5 22.5 H29.5 V31 Q29.5 33.5 27 33.5 Q26 36.5 23.5 35 Q22 37.5 19.5 35.5 Q17 37 15.5 34.5 Q10.5 34.5 10.5 31 Z" fill="#2b9a3e" stroke={K} strokeWidth="1.5" strokeLinejoin="round" />
            {face(10.5, 22.5, 19, 12)}
          </g>
        </svg>
      )
    }
    case 'nm-skip':
      return (
        <svg {...common} fill="none" strokeLinecap="round">
          <circle cx="20" cy="20" r="12.5" stroke={K} strokeWidth={sw + 4} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke={K} strokeWidth={sw + 4} />
          <circle cx="20" cy="20" r="12.5" stroke="#fff" strokeWidth={sw} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke="#fff" strokeWidth={sw} />
        </svg>
      )
    case 'nm-cards2':
      return (
        <svg {...common}>
          <rect x="16.5" y="4" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" />
          <rect x="8.5" y="13" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" />
        </svg>
      )
    case 'nm-swap': {
      // small chunky S-shaped double arrow (the +4 Reverse corner mark)
      return (
        <svg {...common} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-40 20 20)">
            <path d="M7 25 V15 Q7 10 12 10 H22" />
            <polygon points="32,10 22,3.5 22,16.5" fill="#fff" strokeWidth="2" />
            <path d="M33 15 V25 Q33 30 28 30 H18" />
            <polygon points="8,30 18,23.5 18,36.5" fill="#fff" strokeWidth="2" />
          </g>
        </svg>
      )
    }
    case 'nm-wildrev4': {
      // four upright cards (with a thick dark edge) and one chunky white S-shaped double arrow over them (from the photo)
      const cards = [
        ['#f7c70f', 21, 3, 14, 20, 2],
        ['#1d6fd6', 6, 8, 14, 20, -2],
        ['#2b9a3e', 3, 20, 13, 17, 0],
        ['#d11d28', 20, 18, 14, 20, 3],
      ]
      const arrows = (
        <g transform="translate(20 20) scale(.74) translate(-20 -20) rotate(-40 20 20)">
          <path d="M7 25 V15 Q7 10 12 10 H22" />
          <polygon points="32,10 22,3.5 22,16.5" />
          <path d="M33 15 V25 Q33 30 28 30 H18" />
          <polygon points="8,30 18,23.5 18,36.5" />
        </g>
      )
      return (
        <svg {...common}>
          {cards.map(([c, x, y, w, h, r]) => (
            <g key={c} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
              <rect x={x + 1.3} y={y + 1.6} width={w} height={h} rx="2.4" fill={K} />
              <rect x={x} y={y} width={w} height={h} rx="2.4" fill={c} stroke={K} strokeWidth="1.5" />
            </g>
          ))}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g stroke={K} strokeWidth="7" fill={K}>{arrows}</g>
            <g stroke="#fff" strokeWidth="3.6" fill="#fff">{arrows}</g>
          </g>
        </svg>
      )
    }
    case 'nm-pile6':
    case 'nm-pile10': {
      // No Mercy +6 / +10: a messy pile of coloured cards (the +10 has two blank white ones)
      const Y = '#f7c70f', B = '#1d6fd6', R = '#d11d28', G = '#2b9a3e', W = '#fff'
      const six = [[6, 3, -10, Y, 13, 18], [19, 2, 12, B, 13, 18], [3, 14, -6, R, 13, 18], [21, 14, 8, G, 13, 18], [12, 20, -4, B, 13, 18], [12, 9, 4, R, 13, 18]]
      const ten = [[2, 3, -8, Y, 10, 14], [13, 1, 6, B, 10, 14], [25, 3, 10, G, 10, 14], [2, 14, -6, R, 10, 14], [12, 12, 4, W, 10, 14], [23, 13, -8, R, 10, 14], [29, 14, 12, G, 10, 14], [5, 25, -4, B, 10, 14], [16, 24, 6, W, 10, 14], [27, 25, -10, Y, 10, 14]]
      return (
        <svg {...common}>
          {(name === 'nm-pile6' ? six : ten).map(([x, y, r, c, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="2.2" transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} fill={c} stroke={K} strokeWidth="1.8" />
          ))}
        </svg>
      )
    }
    case 'nm-roulette': {
      // No Mercy Colour Roulette: four sad little cards, wider than tall, piled up (yellow on top, green in front)
      const face = (x, y, w, h) => (
        <>
          <circle cx={x + w * 0.32} cy={y + h * 0.4} r="1.25" fill={K} />
          <circle cx={x + w * 0.68} cy={y + h * 0.4} r="1.25" fill={K} />
          <path d={`M${x + w * 0.26} ${y + h * 0.82} Q${x + w * 0.5} ${y + h * 0.5} ${x + w * 0.74} ${y + h * 0.82}`} fill="none" stroke={K} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
      return (
        <svg {...common}>
          <g transform="rotate(-3 20 20)">
            <path d="M12 3.5 Q12 2.5 13 2.5 H26 Q27 2.5 27 3.5 L28 15 H11 Z" fill="#f7c70f" stroke={K} strokeWidth="1.5" strokeLinejoin="round" />
            {face(11, 2.5, 17, 12.5)}
          </g>
          <g transform="rotate(-6 11 19)">
            <rect x="2" y="12.5" width="17" height="13" rx="3" fill="#d11d28" stroke={K} strokeWidth="1.5" />
            {face(2, 12.5, 17, 13)}
          </g>
          <g transform="rotate(5 29 19)">
            <rect x="20" y="12.5" width="17" height="13" rx="3" fill="#1d6fd6" stroke={K} strokeWidth="1.5" />
            {face(20, 12.5, 17, 13)}
          </g>
          <g transform="rotate(-2 20 29)">
            <path d="M10.5 22.5 H29.5 V31 Q29.5 33.5 27 33.5 Q26 36.5 23.5 35 Q22 37.5 19.5 35.5 Q17 37 15.5 34.5 Q10.5 34.5 10.5 31 Z" fill="#2b9a3e" stroke={K} strokeWidth="1.5" strokeLinejoin="round" />
            {face(10.5, 22.5, 19, 12)}
          </g>
        </svg>
      )
    }
    case 'nm-skip':
      return (
        <svg {...common} fill="none" strokeLinecap="round">
          <circle cx="20" cy="20" r="12.5" stroke={K} strokeWidth={sw + 4} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke={K} strokeWidth={sw + 4} />
          <circle cx="20" cy="20" r="12.5" stroke="#fff" strokeWidth={sw} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke="#fff" strokeWidth={sw} />
        </svg>
      )
    case 'nm-cards2':
      return (
        <svg {...common}>
          <rect x="16.5" y="4" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" />
          <rect x="8.5" y="13" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" />
        </svg>
      )
    case 'nm-swap':
      // small S-shaped double arrow (the +4 Reverse corner mark)
      return (
        <svg {...common} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 29 L29 11" />
          <polyline points="19,10.5 29.5,10.5 29.5,21" />
          <polyline points="10.5,19 10.5,29.5 21,29.5" />
        </svg>
      )
    case 'nm-wildrev4': {
      // four upright cards with one slim white S-shaped double arrow over them (from the photo)
      const cards = [
        ['#f7c70f', 21, 2, 3],
        ['#1d6fd6', 7, 7, -4],
        ['#2b9a3e', 5, 19, -2],
        ['#d11d28', 21, 17, 4],
      ]
      const arrows = (
        <g transform="rotate(-42 20 20)">
          <path d="M9 14.5 H30" />
          <polyline points="25,9.5 30,14.5 25,19.5" />
          <path d="M31 25.5 H10" />
          <polyline points="15,20.5 10,25.5 15,30.5" />
        </g>
      )
      return (
        <svg {...common}>
          {cards.map(([c, x, y, r]) => (
            <rect key={c} x={x} y={y} width="13" height="19" rx="2.4" transform={`rotate(${r} ${x + 6.5} ${y + 9.5})`} fill={c} stroke={K} strokeWidth="1.5" />
          ))}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g stroke={K} strokeWidth="6">{arrows}</g>
            <g stroke="#fff" strokeWidth="3">{arrows}</g>
          </g>
        </svg>
      )
    }
    case 'nm-pile6':
    case 'nm-pile10': {
      // No Mercy +6 / +10: a messy pile of coloured cards (the +10 has two blank white ones)
      const Y = '#f7c70f', B = '#1d6fd6', R = '#d11d28', G = '#2b9a3e', W = '#fff'
      const six = [[6, 3, -10, Y, 13, 18], [19, 2, 12, B, 13, 18], [3, 14, -6, R, 13, 18], [21, 14, 8, G, 13, 18], [12, 20, -4, B, 13, 18], [12, 9, 4, R, 13, 18]]
      const ten = [[2, 3, -8, Y, 10, 14], [13, 1, 6, B, 10, 14], [25, 3, 10, G, 10, 14], [2, 14, -6, R, 10, 14], [12, 12, 4, W, 10, 14], [23, 13, -8, R, 10, 14], [29, 14, 12, G, 10, 14], [5, 25, -4, B, 10, 14], [16, 24, 6, W, 10, 14], [27, 25, -10, Y, 10, 14]]
      return (
        <svg {...common}>
          {(name === 'nm-pile6' ? six : ten).map(([x, y, r, c, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="2.2" transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} fill={c} stroke={K} strokeWidth="1.8" />
          ))}
        </svg>
      )
    }
    case 'nm-roulette': {
      // No Mercy Colour Roulette: little cards with faces, one smiling, the rest not
      const faces = [
        ['#f7c70f', 14, 2, -6, true],
        ['#d11d28', 3, 14, -10, false],
        ['#1d6fd6', 20, 13, 10, false],
        ['#2b9a3e', 11, 21, -3, false],
      ]
      return (
        <svg {...common}>
          {faces.map(([c, x, y, r, happy]) => (
            <g key={c} transform={`rotate(${r} ${x + 7} ${y + 8})`}>
              <rect x={x} y={y} width="14" height="16" rx="3" fill={c} stroke={K} strokeWidth="1.8" />
              <circle cx={x + 4.6} cy={y + 6} r="1.3" fill={K} />
              <circle cx={x + 9.4} cy={y + 6} r="1.3" fill={K} />
              <path d={happy ? `M${x + 4} ${y + 9.5} Q${x + 7} ${y + 13} ${x + 10} ${y + 9.5}` : `M${x + 4} ${y + 12.5} Q${x + 7} ${y + 9} ${x + 10} ${y + 12.5}`} fill="none" stroke={K} strokeWidth="1.5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      )
    }
    case 'nm-skip':
      return (
        <svg {...common} fill="none" strokeLinecap="round">
          <circle cx="20" cy="20" r="12.5" stroke={K} strokeWidth={sw + 4} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke={K} strokeWidth={sw + 4} />
          <circle cx="20" cy="20" r="12.5" stroke="#fff" strokeWidth={sw} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke="#fff" strokeWidth={sw} />
        </svg>
      )
    case 'nm-cards2':
      return (
        <svg {...common}>
          <rect x="16.5" y="4" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" />
          <rect x="8.5" y="13" width="15" height="22" rx="3" fill="#fff" stroke={K} strokeWidth="2.6" />
        </svg>
      )
    case 'nm-swap':
      return (
        <svg {...common} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 29 L29 11" />
          <polyline points="19,10.5 29.5,10.5 29.5,21" />
          <polyline points="10.5,19 10.5,29.5 21,29.5" />
        </svg>
      )
    case 'nm-wildrev4': {
      const cards = [
        ['#1d6fd6', 6, 6, -14],
        ['#f7c70f', 21, 3, 10],
        ['#2b9a3e', 5, 20, -8],
        ['#d11d28', 20, 18, 14],
      ]
      const arrows = (
        <>
          <path d="M8 14 H31" />
          <polyline points="25,8 31,14 25,20" />
          <path d="M32 27 H9" />
          <polyline points="15,21 9,27 15,33" />
        </>
      )
      return (
        <svg {...common}>
          {cards.map(([c, x, y, r]) => (
            <rect key={c} x={x} y={y} width="13" height="18" rx="2.5" transform={`rotate(${r} ${x + 6.5} ${y + 9})`} fill={c} stroke={K} strokeWidth="1.6" />
          ))}
          <g transform="rotate(-45 20 20)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g stroke={K} strokeWidth="9">{arrows}</g>
            <g stroke="#fff" strokeWidth="4.5">{arrows}</g>
          </g>
        </svg>
      )
    }
    case 'skip':
      return (
        <svg {...common}>
          <circle className="ol" cx="20" cy="20" r="12.5" fill="none" stroke="none" strokeWidth={sw} />
          <line className="ol" x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke="none" strokeWidth={sw} strokeLinecap="round" />
          <circle cx="20" cy="20" r="12.5" fill="none" stroke="currentColor" strokeWidth={sw} />
          <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" />
        </svg>
      )
    case 'reverse':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 23 V16 Q9 11 14 11 H25" />
          <polyline points="21,5.5 27,11 21,16.5" />
          <path d="M31 17 V24 Q31 29 26 29 H15" />
          <polyline points="19,23.5 13,29 19,34.5" />
        </svg>
      )
    case 'trade':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 14 H31" />
          <polyline points="25,8 31,14 25,20" />
          <path d="M32 27 H9" />
          <polyline points="15,21 9,27 15,33" />
        </svg>
      )
    case 'cards2':
      return (
        <svg {...common}>
          <rect x="7" y="12" width="15" height="21" rx="3" transform="rotate(-14 14 22)" fill="currentColor" stroke="#fff" strokeWidth="2" />
          <rect x="18" y="7" width="15" height="21" rx="3" transform="rotate(10 25 17)" fill="currentColor" stroke="#fff" strokeWidth="2" />
        </svg>
      )
    case 'cards3':
      return (
        <svg {...common}>
          {[-16, 0, 16].map((r, i) => (
            <rect key={r} x={9 + i * 5} y="8" width="14" height="20" rx="3" transform={`rotate(${r} ${16 + i * 5} 30)`} fill="currentColor" stroke="#fff" strokeWidth="2" />
          ))}
        </svg>
      )
    case 'four':
      return (
        <svg {...common}>
          {FOUR.map((c, i) => (
            <rect key={c} x={6 + i * 6.5} y="10" width="12" height="18" rx="2.5" transform={`rotate(${-21 + i * 14} ${12 + i * 6.5} 34)`} fill={c} stroke="#fff" strokeWidth="1.6" />
          ))}
        </svg>
      )
    case 'flip':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="13" y="9" width="14" height="20" rx="3" fill="currentColor" stroke="#fff" strokeWidth="2" transform="skewY(-8) translate(0 3)" />
          <path d="M6 22 Q6 34 18 34" />
          <polyline points="14,30 18,34 14,38" />
          <path d="M34 18 Q34 6 22 6" />
          <polyline points="26,2 22,6 26,10" />
        </svg>
      )
    case 'rotate':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M31 20 A11 11 0 1 1 26 10.5" />
          <polyline points="27,3.5 27,11 19.5,11" />
        </svg>
      )
    case 'pile6':
    case 'pile10': {
      // a messy pile of little cards: 6 or 10 of them
      const n = name === 'pile6' ? 6 : 10
      const spots = [[6, 9, -18], [15, 5, 8], [22, 12, -6], [9, 18, 14], [19, 20, -14], [26, 4, 20], [3, 24, 6], [24, 24, 10], [13, 12, 2], [28, 15, -22]]
      return (
        <svg {...common}>
          {spots.slice(0, n).map(([x, y, r], i) => (
            <rect key={i} x={x} y={y} width="10" height="14" rx="2" transform={`rotate(${r} ${x + 5} ${y + 7})`} fill={FOUR[i % 4]} stroke="#fff" strokeWidth="1.4" />
          ))}
        </svg>
      )
    }
    case 'updown': // Liar's UNO Reverse: two fat arrows the opposite way
      return (
        <svg {...common}>
          <path d="M14 2 L22.7 11.5 H18.2 V16 L19.5 24.3 H14 Q10.9 24.3 10.9 21 V11.5 H6.8 Z" fill="currentColor" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M14 2 L22.7 11.5 H18.2 V16 L19.5 24.3 H14 Q10.9 24.3 10.9 21 V11.5 H6.8 Z" fill="currentColor" transform="rotate(180 19.6 20)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'wildcards': // Liar's UNO Wild Draw Four: four coloured cards, staggered
      return (
        <svg {...common}>
          <rect x="4" y="4" width="14" height="19" rx="2.5" fill="#2e9a3a" transform="rotate(-12 11 13)" />
          <rect x="21" y="3" width="14" height="19" rx="2.5" fill="#1d5db8" transform="rotate(12 28 12)" />
          <rect x="6" y="17" width="14" height="19" rx="2.5" fill="#c5191f" transform="rotate(8 13 26)" />
          <rect x="21" y="16" width="14" height="19" rx="2.5" fill="#f2c400" transform="rotate(-8 28 25)" />
        </svg>
      )
    case 'bubble': // Liar's UNO Wild Liar's Challenge: a speech bubble in the four colours
      return (
        <svg {...common}>
          <defs>
            <clipPath id={uid}>
              <path d="M6 5 H34 Q36 5 36 7 V25 Q36 27 34 27 H20 L11 35 V27 H6 Q4 27 4 25 V7 Q4 5 6 5 Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid})`}>
            <rect x="0" y="0" width="20" height="16" fill="#c5191f" />
            <rect x="20" y="0" width="20" height="16" fill="#1d5db8" />
            <rect x="0" y="16" width="20" height="24" fill="#f2c400" />
            <rect x="20" y="16" width="20" height="24" fill="#2e9a3a" />
          </g>
          <path d="M6 5 H34 Q36 5 36 7 V25 Q36 27 34 27 H20 L11 35 V27 H6 Q4 27 4 25 V7 Q4 5 6 5 Z" fill="none" stroke="#0b0b0b" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    case 'target':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="3.5">
          <circle cx="20" cy="20" r="14" />
          <circle cx="20" cy="20" r="7.5" />
          <circle cx="20" cy="20" r="2" fill="currentColor" />
        </svg>
      )
    case 'wheel':
      return (
        <svg {...common}>
          {FOUR.map((c, i) => {
            const a0 = (i * Math.PI) / 2 - Math.PI / 2
            const a1 = a0 + Math.PI / 2
            const p = (a) => `${20 + 15 * Math.cos(a)} ${20 + 15 * Math.sin(a)}`
            return <path key={c} d={`M20 20 L${p(a0)} A15 15 0 0 1 ${p(a1)} Z`} fill={c} />
          })}
          <circle cx="20" cy="20" r="15" fill="none" stroke="#fff" strokeWidth="2" />
        </svg>
      )
    default:
      return null
  }
}

// How each value looks: corner text or icon, and the center (icon and/or big text)
const LOOK = {
  skip: { corner: 'skip', icon: 'skip' },
  reverse: { corner: 'reverse', icon: 'reverse' },
  draw1: { corner: '+1', text: '+1' },
  draw2: { corner: '+2', icon: 'cards2' },
  draw4: { corner: '+4', text: '+4' },
  draw5: { corner: '+5', text: '+5' },
  skipall: { corner: 'skip', icon: 'skip', sub: 'ALL' },
  discardall: { corner: 'ALL', icon: 'cards3', sub: 'ALL' },
  flip: { corner: 'flip', icon: 'flip' },
  hit2: { corner: 'H2', icon: 'target', sub: 'HIT 2' },
  trade: { corner: 'trade', icon: 'trade' },
  // wild cards: the oval itself is the four-color wheel, so they only need text or a white icon
  wild: { corner: 'wheel' },
  wild4: { corner: '+4', text: '+4' },
  wilddraw2: { corner: '+2', text: '+2' },
  wilddrawcolor: { corner: '+?', text: '+?' },
  wildrev4: { corner: '4', cornerIcon: 'reverse', icon: 'reverse', sub: '+4' },
  wild6: { corner: '+6', icon: 'pile6', plain: true },
  wild10: { corner: '+10', icon: 'pile10', plain: true },
  roulette: { corner: '?', text: '?' },
  wildhitfire: { corner: 'HF', icon: 'target', sub: 'FIRE' },
  wildallhit: { corner: 'AH', text: 'ALL', sub: 'HIT' },
  wildliar: { corner: '?!', text: '?!', sub: 'LIAR' },
}

const ICON_CORNERS = ['skip', 'reverse', 'trade', 'flip', 'wheel', 'updown', 'wildcards', 'bubble']

// Liar's UNO draws a few cards its own way (after the printed cards)
const LOOK_LIAR = {
  reverse: { corner: 'updown', icon: 'updown' },
  draw2: { corner: '+2', plus: '2' },
  wild4: { corner: '+4', icon: 'wildcards' },
  wildliar: { corner: 'bubble', icon: 'bubble' },
}
const lookOf = (value, liar) => (liar && LOOK_LIAR[value]) || LOOK[value]

// the little colour symbol printed at the top and bottom edge of a card (so colours can be told apart): circle, square, diamond, triangle
function Mark({ color, className }) {
  const p = { fill: 'none', stroke: '#fff', strokeWidth: 1.2, strokeLinejoin: 'round' }
  return (
    <svg className={`cb-mark ${className}`} viewBox="0 0 10 10" aria-hidden>
      {color === 'red' && <circle cx="5" cy="5" r="3" {...p} />}
      {color === 'blue' && <rect x="2" y="2" width="6" height="6" {...p} />}
      {color === 'yellow' && <path d="M5 .5 L6.4 3.6 L9.5 5 L6.4 6.4 L5 9.5 L3.6 6.4 L.5 5 L3.6 3.6 Z" {...p} />}
      {color === 'green' && <path d="M1.5 2.5 H8.5 L5 8.5 Z" {...p} />}
    </svg>
  )
}

// No Mercy draws these cards with its own icons (from the photos)
const NM_ICON = { reverse: 'nm-rev2', skip: 'nm-skip', cards2: 'nm-cards2' }

// The small mark in two corners: a number, a short text like "+4", an icon, or an icon + text
function Corner({ f, className, liar, bar, special }) {
  const look = lookOf(f.value, liar)
  const c = look ? look.corner : f.value
  let icon = look?.cornerIcon ?? (ICON_CORNERS.includes(c) ? c : null)
  let text = ICON_CORNERS.includes(c) ? null : c
  if (bar && f.value === 'wildrev4') {
    icon = 'nm-swap'
    text = '+4'
  } else if (bar && f.value === 'reverse') {
    icon = 'nm-swap'
  } else if (bar && f.value === 'skipall') {
    icon = 'nm-reverse'
  } else if (bar && f.value === 'discardall') {
    icon = 'nm-discard-mini'
    text = null
  } else if (bar && f.value === 'roulette') {
    icon = 'nm-roulette'
    text = null
  } else if (bar && icon && NM_ICON[icon]) icon = NM_ICON[icon]
  return (
    <span className={`corner ${className}${text && text.length > 2 ? ' long' : ''}`}>
      {!bar && f.value === 'reverse' && (
        <span className="cl-rev-mini">
          <Icon name="nm-swap" small />
        </span>
      )}
      {icon && (
        <span className={`corner-icon i-${icon}`}>
          <Icon name={icon} small />
        </span>
      )}
      {text && <span className={`corner-text${text.length === 2 ? ' pair' : ''}${text === '6' || text === '9' ? ' digit-u' : ''}`}>{text}</span>}
      {special && (
        <span className="corner-mark">
          <Icon name={special.icon === 'rotate' ? 'nm-rot' : special.icon} small />
        </span>
      )}
    </span>
  )
}

function nmIcon(bar, value, icon) {
  if (!bar) return icon
  if (value === 'wildrev4') return 'nm-wildrev4'
  if (value === 'wild6') return 'nm-pile6'
  if (value === 'discardall') return 'nm-discard'
  if (value === 'skipall') return 'nm-reverse'
  if (value === 'wild10') return 'nm-pile10'
  return NM_ICON[icon] ?? icon
}

function Center({ f, liar, bar }) {
  const look = lookOf(f.value, liar)
  const rouletteNm = bar && f.value === 'roulette'
  if (!look) return (String(f.value) === '6' || String(f.value) === '9') ? <span className="digit-u">{f.value}</span> : f.value
  return (
    <span className="face-center">
      {f.value === 'reverse' && !bar && (
        <span className="cl-rev">
          <Icon name="nm-rev2" />
        </span>
      )}
      {f.value === 'wild4' && (
        <span className="cl-cards">
          <Icon name="cl-cards" />
        </span>
      )}
      {(look.icon || rouletteNm) && (
        <span className={`center-icon i-${rouletteNm ? 'nm-roulette' : nmIcon(bar, f.value, look.icon)}`}>
          <Icon name={rouletteNm ? 'nm-roulette' : nmIcon(bar, f.value, look.icon)} />
        </span>
      )}
      {look.plus ? (
        <span className="center-text">
          <sup className="plus">+</sup>
          {look.plus}
        </span>
      ) : (
        look.text && !rouletteNm && <span className="center-text">{look.text}</span>
      )}
      {look.sub && <span className="center-sub">{look.sub}</span>}
    </span>
  )
}

// One card. `side` picks the face for Flip cards. `peek` shows a card's other side (Flip).
// faceDown shows the back. onClick makes it clickable.
// rules: the game's rules, so cards can show special powers (like Seven-O on 7 and 0)
export default function Card({ card, side = 'light', rules, faceDown, peek, playable, jumpable, dim, flipIn, onClick }) {
  // Liar's UNO: a card played face down shows its back, and what its player SAID it is
  if (!faceDown && card?.faceDown) {
    const said = card.claim
    return (
      <div className="card back claimed" title={said ? `Face down. They said: ${label(said)}` : 'Face down'}>
        <span className="back-mark">★</span>
        {said && <span className={`claim-tag ${said.color}`}>{label(said)}</span>}
      </div>
    )
  }
  if (faceDown) {
    // the table sets --back-img when there is an image for this mode's back (see Game.jsx)
    return (
      <div className="card back">
        <span className="back-mark">★</span>
      </div>
    )
  }

  const f = faceOf(card, side)
  const m = meta(f.value)
  const image = cardImage(f)
  const special = specialOf(f, rules)
  const liarMode = !!rules?.liar
  const bar = rules?.mercy !== undefined // No Mercy: 6 and 9 get their underline bar
  // hover text: the card's name and what it does
  const liar = !!rules?.liar && card.liar === true
  const tip = [label(f), m.text, special && `${special.name}: ${special.text}`, card.flex && `Flex: can become ${card.flex} while your power is charged.`, liar && "Liar's Card: played face down. Say what it is, truthfully or not."]
    .filter(Boolean)
    .join('\n')
  const classes = [
    'card',
    f.color,
    `v-${f.value}`,
    m.wild && 'any-wild',
    lookOf(f.value, liarMode)?.plain && 'plain-oval',
    card.flex && 'has-flex',
    side === 'dark' && 'dark-face',
    peek && 'peek',
    image && 'has-img',
    playable && 'playable',
    jumpable && 'jumpable',
    dim && 'dim',
    flipIn && 'flip-in',
    special && 'has-special',
    liar && 'is-liar',
  ]
    .filter(Boolean)
    .join(' ')

  // a <button> only when it can be clicked; otherwise a <div>, so it never blocks clicks on a parent (like the deck)
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      {...(onClick ? { type: 'button', onClick } : {})}
      className={classes}
      title={tip}
      style={card.flex ? { '--flex': FLEX_HEX[card.flex] } : undefined}
    >
      {image ? (
        <img src={image} alt={label(f)} draggable="false" />
      ) : (
        <>
          {bar && f.value === 'discardall' ? (
            <NmDiscardArt />
          ) : (
            <>
              <Corner f={f} className="tl" liar={liarMode} bar={bar} special={special} />
              <span className="oval">
                <Center f={f} liar={liarMode} bar={bar} />
              </span>
              <Corner f={f} className="br" liar={liarMode} bar={bar} special={special} />
            </>
          )}
          {(liarMode || (bar && f.value !== 'discardall')) && <Mark color={f.color} className="top" />}
          {(liarMode || (bar && f.value !== 'discardall')) && <Mark color={f.color} className="bottom" />}
        </>
      )}
      {special && (
        <span className="rule-badge" title={`${special.name}: ${special.text}`}>
          <Icon name={special.icon} small />
        </span>
      )}
      {liar && (
        <span className="liar-badge" title="Liar's Card: played face down">
          🎭
        </span>
      )}
      {card.flex && (
        <span className="flex-badge" style={{ '--flex': FLEX_HEX[card.flex] }} title={`Flex: can become ${card.flex}`}>
          ⚡
        </span>
      )}
    </Tag>
  )
}
