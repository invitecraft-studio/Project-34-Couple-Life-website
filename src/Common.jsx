import { useInView } from './hooks.js'

// Words slide up from behind a mask, one after another.
export function RiseText({ text, className = '', base = 0, step = 70 }) {
  const [ref, seen] = useInView(0.3)
  return (
    <span ref={ref} className={`rise ${seen ? 'in' : ''} ${className}`}>
      {text.split(' ').map((w, i) => (
        <span className="rw" key={i}>
          <span style={{ transitionDelay: `${base + i * step}ms` }}>{w}&nbsp;</span>
        </span>
      ))}
    </span>
  )
}

// Wraps children and adds .in once visible.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, threshold = 0.2, children, style, ...rest }) {
  const [ref, seen] = useInView(threshold)
  return (
    <Tag ref={ref} className={`${className} ${seen ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  )
}
