import { useEffect, useRef, useState } from 'react'
import Intro from './Intro.jsx'
import Petals from './Petals.jsx'
import Hero from './Hero.jsx'
import Footer from './Footer.jsx'
import { Strangers, Glance, Unspoken, Noticing, Yes, Wedding, Finale } from './Chapters.jsx'

function Thread() {
  const ref = useRef(null)
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      ref.current?.style.setProperty('--sp', p.toFixed(4))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div ref={ref} className="thread-bar" aria-hidden="true">
      <i />
      <b>{'\u2764'}</b>
    </div>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <>
      <Intro onDone={() => setTimeout(() => setReady(true), 500)} />
      <Petals />
      <Thread />
      <main>
        <Hero ready={ready} />
        <Strangers />
        <Glance />
        <Unspoken />
        <Noticing />
        <Yes />
        <Wedding />
        <Finale />
      </main>
      <Footer />
    </>
  )
}
