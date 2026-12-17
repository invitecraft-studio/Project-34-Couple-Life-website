import { useEffect, useRef } from 'react'

// Soft petals drifting over the whole page.
export default function Petals() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    const cols = ['rgba(214,128,140,', 'rgba(222,176,96,', 'rgba(236,205,190,']
    const make = (init) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : -20,
      s: 5 + Math.random() * 8,
      vy: 0.3 + Math.random() * 0.7,
      sw: Math.random() * 6.28,
      sp: 0.005 + Math.random() * 0.012,
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.03,
      c: cols[Math.floor(Math.random() * cols.length)],
      a: 0.25 + Math.random() * 0.35,
    })
    let ps = []
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      cv.style.width = w + 'px'
      cv.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ps = Array.from({ length: w < 600 ? 12 : 24 }, () => make(true))
    }
    resize()
    window.addEventListener('resize', resize)
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.y += p.vy
        p.sw += p.sp
        p.x += Math.sin(p.sw) * 0.6
        p.r += p.vr
        if (p.y > h + 20) Object.assign(p, make(false))
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.fillStyle = p.c + p.a + ')'
        ctx.beginPath()
        ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, 6.28)
        ctx.fill()
        ctx.restore()
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="petals" aria-hidden="true" />
}
