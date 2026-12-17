import { useEffect, useState } from 'react'
import { couple } from './data.js'

// Opening: a lotus blooms, then the cream curtain irises away.
export default function Intro({ onDone }) {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = gone ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [gone])

  const enter = () => {
    setOpen(true)
    onDone?.()
    setTimeout(() => setGone(true), 1500)
  }
  if (gone) return null
  return (
    <div className={`intro ${open ? 'open' : ''}`}>
      <div className="lotus" aria-hidden="true">
        {[...Array(9)].map((_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
        <b />
      </div>
      <p className="intro-names">
        {couple.a} <span>&amp;</span> {couple.b}
      </p>
      <p className="intro-sub">A story we are finally telling out loud</p>
      <button className="btn" onClick={enter}>
        Begin our story
      </button>
    </div>
  )
}
