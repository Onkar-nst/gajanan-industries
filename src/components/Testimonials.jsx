import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eyebrow, ease } from './Motion'

const initials = (name) => name.replace(/\(.*?\)/g, '').replace(/^(Colonel|Mr\.|Ms\.)\s/, '').split(' ').filter(Boolean).map((p) => p[0]).join('').slice(0, 2)

/** Centred quote carousel with person pills and a progress timer (used on Home and Clientele). */
export default function Testimonials({ items, eyebrow = 'Customer Testimonials', className = 'section--white', long = false }) {
  const [i, setI] = useState(0)
  const t = items[i]
  useEffect(() => {
    const id = setTimeout(() => setI((n) => (n + 1) % items.length), long ? 9000 : 7000)
    return () => clearTimeout(id)
  }, [i, items.length, long])
  return (
    <section className={`section ${className} tm3${long ? ' tm3--long' : ''}`}>
      <div className="container tm3__inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="tm3__stage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              className="tm3__quote"
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
              transition={{ duration: 0.6, ease }}
            >
              &ldquo;{t.quote}&rdquo;
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="tm3__people" role="tablist" aria-label="Testimonials">
          {items.map((p, n) => (
            <button key={p.name} role="tab" aria-selected={n === i} className={`tm3__person${n === i ? ' active' : ''}`} onClick={() => setI(n)}>
              <span className="avatar">{initials(p.name)}</span>
              <span className="tm3__who"><strong>{p.name}</strong><small>{p.company ? `${p.role}, ${p.company}` : p.role}</small></span>
              {n === i && (
                <motion.i key={i} className="tm3__timer" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: long ? 9 : 7, ease: 'linear' }} />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
