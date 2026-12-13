// No Mercy "Discard All" artwork, drawn in the coordinates of the reference photo (360 x 555).
// Every shape was measured from the photo: the ring is a fitted ellipse, each card face is the outline of
// the visible white area, the pile layers and both arrows follow the dark pixels.
const K = '#0a0a0f'
const WHITE = '#f4f4f8'

const FAN = [
  '123,197 138,188 150,184 171,274 170,276 165,278 160,277 123,201',
  '156,175 159,172 184,166 188,167 183,267 179,268 174,266 171,256',
  '188,250 196,161 199,159 212,159 234,161 234,164 209,263 190,261 188,258',
  '206,248 245,159 250,159 273,168 296,178 303,183 264,276 256,276 208,256',
]
const PILE = [
  '69,394 159,398 157,400 80,397 71,396',
  '69,400 159,405 157,407 78,404 69,402',
  '69,408 147,411 159,412 156,414 73,410',
  '69,414 159,420 148,421 75,417',
  '69,385 99,332 161,333 166,335 166,343 159,393 78,390 69,388',
]
// the arrow from the fan down to the pile (it starts under the front card)
const ARROW =
  '238,268 242.6,268 239,276 233,288 226,300 218,310 213,316 207,322 201,326 202,330 204,332.5 193,335 178,335.5 179,330 181,326 183,322 185,318 187,313.5 199,312 204,310 207,308 211,304 215,300 220,294 225,288 229,282 233,276'
// the little corner mark (top-left); the bottom-right one is the same turned half a way round
const MARK_CARDS = [
  '36,82 47,71 72,114 70,116 66,114',
  '49,64 62,56 64,57 77,107 74,108 70,103',
  '67,52 68,49 86,45 88,101 86,102 79,101',
  '87,89 91,42 95,40 120,42 124,44 120,99 89,97 87,94',
]
const MARK_ARROW =
  '67.5,80.5 79,74 96,66 112,61.5 125,59.8 144,59.8 145,56 165.5,69.5 143,80 144.5,70.3 99,70.3 92,72 86,74 79,76 75,78 72,80.5'

function Face({ points }) {
  return <polygon points={points} fill={WHITE} stroke={K} strokeWidth="7.5" strokeLinejoin="round" paintOrder="stroke" />
}

function Mark() {
  return (
    <g>
      <polygon points={MARK_ARROW} fill={K} stroke={K} strokeWidth="1" strokeLinejoin="round" />
      {MARK_CARDS.map((p) => (
        <Face key={p} points={p} />
      ))}
      <polygon points={MARK_ARROW} fill={K} stroke={K} strokeWidth="1" strokeLinejoin="round" clipPath="url(#nmdFrontClip)" />
    </g>
  )
}

export default function NmDiscardArt() {
  return (
    <svg className="nm-art" viewBox="0 0 360 555" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id="nmdFrontClip">
          <rect x="0" y="0" width="360" height="555" />
        </clipPath>
      </defs>
      <ellipse cx="180.3" cy="274.4" rx="127.6" ry="234.7" transform="rotate(29.5 180.3 274.4)" fill="none" stroke={K} strokeWidth="7.5" />
      <polygon points={ARROW} fill={K} stroke={K} strokeWidth="1" strokeLinejoin="round" />
      {FAN.map((p) => (
        <Face key={p} points={p} />
      ))}
      {PILE.map((p) => (
        <Face key={p} points={p} />
      ))}
      <Mark />
      <g transform="rotate(180 180.3 274.4)">
        <Mark />
      </g>
    </svg>
  )
}
