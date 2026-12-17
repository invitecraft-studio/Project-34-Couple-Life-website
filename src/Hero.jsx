import { useEffect, useRef } from 'react'
import { couple, img, story } from './data.js'
import { useScrollVar } from './hooks.js'

const Letters = ({ text, start }) =>
  text.split('').map((c, i) => (
    <span className="lt" key={i} style={{ animationDelay: `${start + i * 90}ms` }}>
      {c}
    </span>
  ))

export default function Hero({ ready }) {
  const ref = useScrollVar()
  const wrap = useRef(null)

  // The portrait leans toward your finger or cursor, like a framed picture hanging in the air.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    let raf = 0
    const move = (e) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--ry', (x * 18).toFixed(2) + 'deg')
        el.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg')
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <header ref={ref} className={`hero ${ready ? 'go' : ''}`}>
      <div className="hero-text">
        <h1 aria-label={`${couple.a} and ${couple.b}`}>
          <span className="nm a" aria-hidden="true">
            <Letters text={couple.a} start={300} />
          </span>
          <span className="amp" aria-hidden="true">&amp;</span>
          <span className="nm b" aria-hidden="true">
            <Letters text={couple.b} start={1100} />
          </span>
        </h1>
        <p className="hero-line">{story.heroLine}</p>
        <div className="scroll-cue" aria-hidden="true">
          <i />
          <span>scroll gently</span>
        </div>
      </div>

      <div className="arch-wrap" ref={wrap}>
        <div className="tilt">
          <svg className="outline" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M6 396 V150 A144 144 0 0 1 294 150 V396" />
          </svg>
          <div className="arch">
            <div className="zoom">
              <img src={img(7)} alt="Anusha and Nani, an illustrated portrait" />
            </div>
            <i className="sheen" aria-hidden="true" />
          </div>
          {[0, 1, 2, 3, 4].map((o) => (
            <i className="orb" key={o} style={{ '--o': o }} aria-hidden="true" />
          ))}
        </div>
        <span className="spark s1" />
        <span className="spark s2" />
        <span className="spark s3" />
      </div>
    </header>
  )
}
