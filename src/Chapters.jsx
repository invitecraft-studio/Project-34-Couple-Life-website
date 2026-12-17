import { useEffect, useId, useRef, useState } from 'react'
import { img, story, couple } from './data.js'
import { RiseText, Reveal } from './Common.jsx'
import { useInView, useScrollVar, useTypewriter } from './hooks.js'

/* ───────── 1. Strangers: two halves of one picture glide together ───────── */
export function Strangers() {
  const s = story.strangers
  const [ref, seen] = useInView(0.3)
  const [ref2, seen2] = useInView(0.3)
  return (
    <section className="ch strangers">
      <h2 className="h-rise">
        <RiseText text={s.title} />
      </h2>
      <div ref={ref} className={`split ${seen ? 'in' : ''}`}>
        <div className="half l" style={{ backgroundImage: `url(${img(4)})` }} />
        <div className="half r" style={{ backgroundImage: `url(${img(4)})` }} />
        <i className="thread" />
      </div>
      <p className="lead">{s.lines[0]}</p>
      <p className="lead soft">{s.lines[1]}</p>
      <div ref={ref2} className={`reach ${seen2 ? 'in' : ''}`}>
        <img src={img(9)} alt="Two people reaching toward each other from facing balconies" />
        <p>{s.caption}</p>
      </div>
    </section>
  )
}

/* ───────── 2. The glance: a wooden door swings open, a locket flips ───────── */
export function Glance() {
  const g = story.glance
  const [ref, seen] = useInView(0.35)
  const [flip, setFlip] = useState(false)
  return (
    <section className="ch glance">
      <Reveal as="h2" className="h-blur">
        {g.title}
      </Reveal>
      <div className="glance-grid">
        <div ref={ref} className={`doorstage ${seen ? 'in' : ''}`}>
          <img src={img(13)} alt="A woman peeking from behind a door at a man in the foreground" />
          <div className="door" aria-hidden="true">
            <span className="panel" />
            <span className="panel" />
            <span className="knob" />
          </div>
        </div>
        <div className="glance-side">
          <Reveal as="p" className="lead h-blur" delay={150}>
            {g.text}
          </Reveal>
          <button
            className={`flip ${flip ? 'on' : ''}`}
            onClick={() => setFlip((f) => !f)}
            aria-pressed={flip}
            aria-label="Flip the locket"
          >
            <span className="face front">
              <img src={img(14)} alt="A woman reflected in a small locket mirror" />
              <em>{g.flipFront}</em>
            </span>
            <span className="face back">
              <span>{g.flipBack}</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

/* ───────── 3. Unspoken: an unsent letter types itself, photos drift ───────── */
export function Unspoken() {
  const u = story.unspoken
  const [ref, seen] = useInView(0.35)
  const text = useTypewriter(u.letter, seen, 26)
  const pr = useScrollVar()
  return (
    <section ref={pr} className="ch unspoken">
      <Reveal as="h2" className="h-type">
        <span>{u.title}</span>
      </Reveal>
      <div className="unspoken-grid">
        <Reveal className="polaroid p1" threshold={0.3}>
          <img src={img(1)} alt="A hand refusing a lotus flower offered from behind" />
          <span>{u.refused}</span>
        </Reveal>
        <div ref={ref} className={`letter ${seen ? 'in' : ''}`}>
          <p>
            <span className="ghost" aria-hidden="true">{u.letter}</span>
            <span className="typed">
              {text}
              <b className="caret" />
            </span>
          </p>
          <small>{u.sign}</small>
          <i className="stamp" aria-hidden="true" />
        </div>
        <div className="polaroid p2 drift">
          <img src={img(8)} alt="A thoughtful girl resting her chin on her hand" />
        </div>
        <div className="polaroid p3 drift2">
          <img src={img(5)} alt="Two people talking under a night sky full of stars" />
        </div>
      </div>
    </section>
  )
}

/* ───────── 4. Noticing: sliding film strip + a lantern that finds their eyes ───────── */
function Eyes() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let raf = 0
    let t = 0
    let manual = false
    let last = 0
    const set = (x, y) => {
      el.style.setProperty('--x', x + '%')
      el.style.setProperty('--y', y + '%')
    }
    const loop = () => {
      if (manual && performance.now() - last > 2500) manual = false
      if (!manual) {
        t += 0.008
        set(50 + 28 * Math.sin(t), 48 + 20 * Math.sin(t * 1.7))
      }
      raf = requestAnimationFrame(loop)
    }
    const move = (e) => {
      const p = e.touches ? e.touches[0] : e
      const r = el.getBoundingClientRect()
      set(((p.clientX - r.left) / r.width) * 100, ((p.clientY - r.top) / r.height) * 100)
      manual = true
      last = performance.now()
    }
    loop()
    el.addEventListener('pointermove', move)
    el.addEventListener('touchmove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('touchmove', move)
    }
  }, [])
  return (
    <div ref={ref} className="eyes">
      <img className="dim" src={img(12)} alt="" aria-hidden="true" />
      <img className="lit" src={img(12)} alt="Two people looking into each other's eyes, close up" />
    </div>
  )
}

function Deck({ cards, hint }) {
  const [ref, seen] = useInView(0.3)
  const [cur, setCur] = useState(0)
  const [drag, setDrag] = useState({ x: 0, y: 0, on: false })
  const st = useRef(null)
  const busy = useRef(false)
  const N = cards.length

  const fling = (dir) => {
    if (busy.current) return
    busy.current = true
    setDrag((d) => ({ x: dir * 720, y: d.y, on: false }))
    setTimeout(() => {
      setCur((c) => (c + 1) % N)
      setDrag({ x: 0, y: 0, on: false })
      busy.current = false
    }, 420)
  }
  const down = (e) => {
    if (busy.current) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    st.current = { x: e.clientX, y: e.clientY }
    setDrag({ x: 0, y: 0, on: true })
  }
  const move = (e) => {
    if (!st.current) return
    setDrag({ x: e.clientX - st.current.x, y: (e.clientY - st.current.y) * 0.35, on: true })
  }
  const up = () => {
    if (!st.current) return
    const dx = drag.x
    st.current = null
    if (Math.abs(dx) > 70) fling(dx > 0 ? 1 : -1)
    else if (Math.abs(dx) < 6) fling(1)
    else setDrag({ x: 0, y: 0, on: false })
  }
  const cancel = () => {
    st.current = null
    setDrag({ x: 0, y: 0, on: false })
  }

  return (
    <div className="deck-wrap">
      <div ref={ref} className={`deck ${seen ? 'in' : ''}`} style={{ '--n': N }} role="group" aria-label="Photographs of our memories">
        {cards.map((c, i) => {
          const pos = (i - cur + N) % N
          const top = pos === 0
          const style = {
            zIndex: N - pos,
            '--pos': pos,
            '--rot': pos === 1 ? '-3deg' : pos === 2 ? '3.4deg' : '0deg',
          }
          if (top) {
            style.transform = `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x * 0.05}deg)`
            if (drag.on) style.transition = 'none'
          }
          return (
            <article
              key={c.n}
              className={`dcard ${top ? 'top' : ''} ${top && drag.on ? 'drag' : ''}`}
              style={style}
              aria-hidden={!top}
              {...(top ? { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: cancel } : {})}
            >
              <div className="ph">
                <img src={img(c.n)} alt={c.t} draggable="false" />
              </div>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </article>
          )
        })}
      </div>
      <div className="dots" aria-hidden="true">
        {cards.map((c, i) => (
          <span key={c.n} className={i === cur ? 'on' : ''} />
        ))}
      </div>
      <button type="button" className="deck-next" onClick={() => fling(1)}>
        {hint}
      </button>
    </div>
  )
}

export function Noticing() {
  const n = story.noticing
  return (
    <section className="ch noticing">
      <Reveal as="h2" className="h-track">
        {n.title}
      </Reveal>
      <Deck cards={n.cards} hint={n.hint} />
      <Eyes />
      <Reveal as="p" className="lead eyes-line h-blur">
        {n.eyes}
      </Reveal>
    </section>
  )
}

/* ───────── 5. The yes: a circle of colour opens, tap to scatter hearts ───────── */
export function Yes() {
  const y = story.yes
  const [ref, seen] = useInView(0.35)
  const [bits, setBits] = useState([])
  const [said, setSaid] = useState(false)
  const burst = () => {
    setSaid(true)
    const id = Date.now()
    const made = Array.from({ length: 28 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 28 + Math.random() * 0.4
      const d = 90 + Math.random() * 150
      return {
        k: id + '-' + i,
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d - 40,
        g: i % 3 === 0 ? '\u2764' : i % 3 === 1 ? '\u273f' : '\u2726',
        s: 14 + Math.random() * 16,
      }
    })
    setBits((b) => [...b, ...made])
    setTimeout(() => setBits((b) => b.filter((x) => !x.k.startsWith(id + '-'))), 1700)
  }
  return (
    <section className="ch yes">
      <div className="yes-grid">
        <div ref={ref} className={`iris ${seen ? 'in' : ''}`}>
          <div className="clipper">
            <img src={img(11)} alt="A man kneeling to adjust the drape of a woman's red saree" />
          </div>
        </div>
        <div className="yes-text">
          <Reveal as="h2" className="h-pop">
            {y.title}
          </Reveal>
          <Reveal as="p" className="lead" delay={200}>
            {y.text}
          </Reveal>
          <div className="yes-btn-wrap">
            <button className={`btn heart-btn ${said ? 'said' : ''}`} onClick={burst}>
              {said ? 'She said yes!' : y.button}
            </button>
            {bits.map((b) => (
              <span key={b.k} className="bit" style={{ '--dx': b.dx + 'px', '--dy': b.dy + 'px', fontSize: b.s }}>
                {b.g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────── 6. Wedding: photographs are painted in by brush strokes; seven steps grow along a thread ───────── */
function zig(h, rows = 6) {
  const step = h / (rows - 1)
  let d = ''
  for (let i = 0; i < rows; i++) {
    const y = +(i * step).toFixed(2)
    const right = i % 2 === 0
    if (i === 0) d += `M-14 ${y}`
    d += right ? ' H114' : ' H-14'
    if (i < rows - 1) {
      const ny = +((i + 1) * step).toFixed(2)
      const x = right ? 114 : -14
      const bulge = right ? 136 : -36
      d += ` C${bulge} ${y} ${bulge} ${ny} ${x} ${ny}`
    }
  }
  return { d, sw: +(step * 1.4).toFixed(2) }
}

function Painted({ src, h, alt, delay = 0, className = '' }) {
  const [ref, seen] = useInView(0.3)
  const uid = useId().replace(/:/g, '')
  const { d, sw } = zig(h)
  return (
    <figure ref={ref} className={`painted ${className} ${seen ? 'in' : ''}`} style={{ '--delay': delay + 'ms' }}>
      <svg viewBox={`0 0 100 ${h}`} role="img" aria-label={alt}>
        <defs>
          <filter id={'f' + uid} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
          </filter>
          <mask id={'m' + uid} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height={h}>
            <path className="stroke" d={d} pathLength="1" fill="none" stroke="#fff" strokeWidth={sw} strokeLinecap="round" filter={`url(#f${uid})`} />
          </mask>
        </defs>
        <rect x="0.4" y="0.4" width="99.2" height={h - 0.8} rx="3" className="canvas" />
        <image href={src} width="100" height={h} preserveAspectRatio="xMidYMid slice" mask={`url(#m${uid})`} />
      </svg>
    </figure>
  )
}

function Steps({ vows }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.68 - r.top) / r.height))
      el.style.setProperty('--prog', p.toFixed(4))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  const words = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh']
  return (
    <div ref={ref} className="steps">
      <svg className="steps-line" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="base" d="M20 0 C26 70 14 140 20 210 S26 350 20 420 S14 560 20 630 S26 770 20 840 S14 930 20 1000" />
        <path className="prog" pathLength="1" d="M20 0 C26 70 14 140 20 210 S26 350 20 420 S14 560 20 630 S26 770 20 840 S14 930 20 1000" />
      </svg>
      <span className="tip" aria-hidden="true">{'\u2764'}</span>
      {vows.map((v, i) => (
        <Reveal key={v.t} className={`step ${i % 2 ? 'r' : 'l'}`} threshold={0.5}>
          <span className="node" aria-hidden="true">
            <i>{'\u2764'}</i>
          </span>
          <div className="step-card">
            <small>The {words[i]} step</small>
            <h3>{v.t}</h3>
            <p>{v.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export function Wedding() {
  const w = story.wedding
  return (
    <section className="ch wedding">
      <Reveal as="h2" className="h-wipe">
        <span>{w.title}</span>
      </Reveal>
      <div className="collage">
        <Painted className="pa" src={img(6)} h={66.4} alt="A couple's arms linked, her hands decorated with lotus henna" />
        <Painted className="pb" src={img(10)} h={117.4} delay={900} alt="A man gently fastening an earring on his bride" />
      </div>
      <Reveal as="h3" className="h-blur steps-title">
        {w.stepsTitle}
      </Reveal>
      <Steps vows={w.vows} />
    </section>
  )
}

/* ───────── 7. Finale: a moonlit card, stars, shooting stars; names sit under the picture ───────── */
export function Finale() {
  const f = story.finale
  const [ref, seen] = useInView(0.25)
  const stars = useRef(
    Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 46,
      s: 1 + Math.random() * 2.2,
      d: Math.random() * 4,
    }))
  ).current
  return (
    <section className="ch finale">
      <div ref={ref} className={`night ${seen ? 'in' : ''}`}>
        <div className="scene">
          <img src={img(15)} alt="A wife with her husband resting in her lap beneath a full moon" />
          <div className="sky" aria-hidden="true">
            {stars.map((s, i) => (
              <i key={i} style={{ left: s.x + '%', top: s.y + '%', width: s.s, height: s.s, animationDelay: s.d + 's' }} />
            ))}
            <b className="shoot" />
            <b className="shoot two" />
            <span className="moon" />
          </div>
        </div>
        <div className="night-text">
          <h2>{f.title}</h2>
          <p className="script">
            {couple.a} <span>&amp;</span> {couple.b}
          </p>
        </div>
      </div>
      <Reveal as="p" className="lead closing h-blur">
        {f.text}
      </Reveal>
    </section>
  )
}
