import { useState } from 'react'

export function Footer() {
  const [draw, setDraw] = useState(0)
  const [drawing, setDrawing] = useState(false)

  return <footer className="footer portfolio-footer">
    <div className="footer-inner">
      <div className="footer-masthead"><span>END OF FIELD NOTES</span><span>DENISH PATEL</span></div>
      <div className="footer-finale">
        <div>
          <p className="footer-eyebrow">Until next time</p>
          <p className="footer-title">Thanks for looking.</p>
        </div>
        <button className="footer-flourish" type="button" onClick={() => {
          setDraw(value => value + 1)
          setDrawing(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        }}
          aria-label="Replay the handwritten flourish">
          <span className="footer-signature" aria-hidden="true">
            <span>Denish</span>
            <svg key={draw} className={drawing ? 'is-drawing' : ''} viewBox="0 0 220 50" fill="none"
              onAnimationEnd={event => {
                if (event.target === event.currentTarget.lastElementChild) setDrawing(false)
              }}>
              <path pathLength="1" d="M5 30C45 8 100 7 162 17s59 9 47 14c-35 13-113 8-174 8 52-7 113-8 170-4" />
              <path pathLength="1" d="M26 46c50-9 113-10 170-6" />
            </svg>
          </span>
        </button>
      </div>
      <div className="footer-colophon"><span>© {new Date().getFullYear()} Denish Patel</span><span>Design / Code / Art</span></div>
    </div>
  </footer>
}
