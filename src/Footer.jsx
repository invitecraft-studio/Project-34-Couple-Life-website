import { useEffect, useRef, useState } from 'react'
import { couple } from './data.js'
import { useInView } from './hooks.js'

const HOLD_MS = 1500

// Footer: the red thread of fate. Two threads travel from opposite edges and tie into a heart.
// Below it, press and hold the heart to fill it with love and make a promise.
export default function Footer() {
  const [ref, seen] = useInView(0.2)
  const [holding, setHolding] = useState(false)
  const [done, setDone] = useState(false)
  const [pulse, setPulse] = useState(0)
  const rect = useRef(null)
  const doneRef = useRef(false)
  const s = useRef({ p: 0, raf: 0, down: false, last: 0 })

  const paint = (p) => {
    const r = rect.current
    if (!r) return
    r.setAttribute('y', (90 * (1 - p)).toFixed(2))
    r.setAttribute('height', (90 * p + 1).toFixed(2))
  }

  const tick = (t) => {
    const st = s.current
    const dt = Math.min(64, t - st.last)
    st.last = t
    if (st.down) {
      st.p = Math.min(1, st.p + dt / HOLD_MS)
      if (st.p >= 1 && !doneRef.current) {
        doneRef.current = true
        setDone(true)
        setPulse((n) => n + 1)
      }
    } else if (!doneRef.current) {
      st.p = Math.max(0, st.p - dt / 450)
    }
    paint(st.p)
    const idle = !st.down && (st.p <= 0 || doneRef.current)
    if (idle) st.raf = 0
    else st.raf = requestAnimationFrame(tick)
  }

  const start = () => {
    const st = s.current
    if (st.down) return
    st.down = true
    setHolding(true)
    if (doneRef.current) setPulse((n) => n + 1)
    st.last = performance.now()
    cancelAnimationFrame(st.raf)
    st.raf = requestAnimationFrame(tick)
  }
  const end = () => {
    const st = s.current
    if (!st.down) return
    st.down = false
    setHolding(false)
    st.last = performance.now()
    cancelAnimationFrame(st.raf)
    st.raf = requestAnimationFrame(tick)
  }
  useEffect(() => () => cancelAnimationFrame(s.current.raf), [])

  const word = (text, startMs) =>
    text.split('').map((c, i) => (
      <span key={i} className="gl" style={{ '--d': `${startMs + i * 110}ms` }}>
        {c}
      </span>
    ))

  return (
    <footer ref={ref} className={`farewell ${seen ? 'in' : ''}`}>
      <svg className="knot-svg" viewBox="0 0 1000 240" aria-hidden="true">
        <path className="tl" pathLength="1" d="M0 190 C120 190 170 70 290 112 C370 140 400 128 444 104" />
        <path className="tr" pathLength="1" d="M1000 190 C880 190 830 70 710 112 C630 140 600 128 556 104" />
        <g className="hg">
          <path className="hf" d="M500 178 C438 136 438 90 468 80 C490 73 500 90 500 98 C500 90 510 73 532 80 C562 90 562 136 500 178 Z" />
          <path className="hl" pathLength="1" d="M500 178 C438 136 438 90 468 80 C490 73 500 90 500 98 C500 90 510 73 532 80 C562 90 562 136 500 178 Z" />
        </g>
      </svg>

      <p className="thanks">Thank you for being part of our story</p>
      <p className="sign" aria-label={`${couple.a} and ${couple.b}`}>
        <span aria-hidden="true">{word(couple.a, 300)}</span>
        <span className="and" aria-hidden="true">&amp;</span>
        <span aria-hidden="true">{word(couple.b, 1000)}</span>
      </p>

      <div className="promise">
        <button
          type="button"
          className={`hold ${holding ? 'holding' : ''} ${done ? 'done' : ''}`}
          aria-label="Press and hold to make a promise"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId)
            start()
          }}
          onPointerUp={end}
          onPointerCancel={end}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
              e.preventDefault()
              start()
            }
          }}
          onKeyUp={(e) => {
            if (e.key === ' ' || e.key === 'Enter') end()
          }}
        >
          {pulse > 0 &&
            [0, 1, 2].map((i) => <span key={`${pulse}-${i}`} className="ripple" style={{ animationDelay: `${i * 0.35}s` }} />)}
          <svg viewBox="0 0 100 90" aria-hidden="true">
            <defs>
              <clipPath id="heartFill">
                <rect ref={rect} x="0" y="90" width="100" height="1" />
              </clipPath>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d4677a" />
                <stop offset="1" stopColor="#a63c4f" />
              </linearGradient>
            </defs>
            <path className="h-base" d="M50 85 C10 55 5 25 28 14 C42 8 50 20 50 26 C50 20 58 8 72 14 C95 25 90 55 50 85Z" />
            <path className="h-fill" clipPath="url(#heartFill)" d="M50 85 C10 55 5 25 28 14 C42 8 50 20 50 26 C50 20 58 8 72 14 C95 25 90 55 50 85Z" />
          </svg>
        </button>
        <p className={`hint ${done ? 'forever' : ''}`} aria-live="polite">
          {done ? 'Promise made. Forever yours.' : holding ? 'Keep holding...' : 'Press and hold the heart to make a promise'}
        </p>
      </div>

      <p className="credit">
        Made with love by{' '}
        <a href="https://instagram.com/invitecraftlove" target="_blank" rel="noreferrer">
          InviteCraft
        </a>
      </p>
    </footer>
  )
}
