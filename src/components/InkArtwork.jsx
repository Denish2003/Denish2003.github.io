// Static by default. The optional motion player supplies a changing frame.
export default function InkArtwork({ frame = 0 }) {
  const LOOP_FRAMES = 240
  const phase = (frame / LOOP_FRAMES) * Math.PI * 2
  const drift = Math.sin(phase) * 12
  const orbitOffset = frame * 2.5

  return (
      <svg
        viewBox="0 0 900 700"
        width="100%"
        height="100%"
        aria-hidden="true"
        style={{ overflow: 'visible' }}
      >
        <g className="motion-orbit-desktop">
          <rect
            x="150"
            y="78"
            width="600"
            height="510"
            fill="none"
            stroke="#f8f8f4"
            strokeWidth="2"
            strokeDasharray="1 14"
            strokeLinecap="round"
            opacity="0.35"
          />
          <rect
            x="150"
            y="78"
            width="600"
            height="510"
            fill="none"
            stroke="#c8f246"
            strokeWidth="5"
            strokeDasharray="84 510"
            strokeDashoffset={-orbitOffset}
            strokeLinecap="round"
          />
        </g>

        <g className="motion-orbit-mobile">
          <path
            d="M80 500 V20 H820 V500"
            fill="none"
            stroke="#f8f8f4"
            strokeWidth="2"
            strokeDasharray="1 14"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M80 500 V20 H820 V500"
            fill="none"
            stroke="#c8f246"
            strokeWidth="5"
            strokeDasharray="84 510"
            strokeDashoffset={-orbitOffset}
            strokeLinecap="round"
          />
        </g>

        <g className="motion-sticker" transform={`translate(-18 ${124 + drift}) rotate(-11 73 65)`}>
          <path
            d="M15 27 C31 5 54 9 63 22 C77 2 103 13 102 34 C127 29 141 51 129 69 C146 86 132 108 108 104 C100 128 72 130 60 112 C42 129 18 115 24 93 C1 89 0 57 19 50 Z"
            fill="#c8f246"
            stroke="#f8f8f4"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M44 67 L61 84 L91 43" fill="none" stroke="#171815" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g className="motion-sticker" transform={`translate(758 ${110 - drift}) rotate(8 78 70)`}>
          <rect x="22" y="24" width="112" height="92" rx="29" fill="#ff795d" stroke="#171815" strokeWidth="3" />
          <text x="78" y="82" textAnchor="middle" fill="#171815" fontFamily="Caveat, cursive" fontSize="39" fontWeight="700">idea!</text>
          <path d="M43 125 Q76 144 106 124" fill="none" stroke="#171815" strokeWidth="3" strokeLinecap="round" />
        </g>

        <g className="motion-sticker" transform={`translate(${-36 - drift} 435) rotate(7 80 55)`}>
          <path d="M11 45 Q37 5 68 39 T128 30 Q148 22 161 51 T124 91 Q93 112 64 86 T18 83 Q-2 74 11 45 Z" fill="#7476e8" stroke="#171815" strokeWidth="3" />
          <text x="83" y="69" textAnchor="middle" fill="#fff" fontFamily="Space Grotesk, sans-serif" fontSize="21" fontWeight="700" letterSpacing="2">LISTEN</text>
        </g>

        <g className="motion-sticker" transform={`translate(750 ${440 + drift}) rotate(-8 80 55)`}>
          <path d="M21 19 L49 4 L66 24 L96 14 L113 37 L145 35 L152 68 L131 91 L102 82 L82 105 L52 88 L27 99 L7 73 Z" fill="#fff" stroke="#171815" strokeWidth="3" strokeLinejoin="round" />
          <path d="M41 57 L69 37 L85 61 L115 43" fill="none" stroke="#171815" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="49" cy="72" r="5" fill="#ff795d" />
          <circle cx="111" cy="72" r="5" fill="#7476e8" />
        </g>

        <g className="motion-doodle">
          <path
            d="M780 275 C829 251 862 269 847 292 C831 318 792 300 812 282 C826 270 844 287 834 295"
            fill="none"
            stroke="#f8f8f4"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </svg>
  )
}
