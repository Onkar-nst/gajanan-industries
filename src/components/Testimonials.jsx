import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ease } from '../lib/motion'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './Testimonials.module.css'

const HOLD = 6500

const initials = (name) => name.replace(/^(Mr|Mrs|Ms|Dr)\.? /, '').split(' ').map((w) => w[0]).slice(0, 2).join('')
const roleOf = (t) => (t.company ? `${t.role}, ${t.company}` : t.role)

/* Resting place of a card by its distance from the front of the deck. */
const pose = (depth) =>
  depth === 0 ? { y: 0, x: 0, rotate: 0, scale: 1, opacity: 1 }
  : depth === 1 ? { y: 20, x: 14, rotate: 2.2, scale: 0.97, opacity: 1 }
  : depth === 2 ? { y: 38, x: 26, rotate: 4.2, scale: 0.94, opacity: 1 }
  : { y: 38, x: 26, rotate: 4.2, scale: 0.94, opacity: 0 }

/** Client quotes: names on the left, a deck of quote cards on the right that turns on its own. */
export default function Testimonials({
  items,
  label = 'Testimonials',
  title = 'What our clients say',
  lead = 'Manufacturers come back to us for the same reasons: parts that match the drawing, deliveries that arrive when promised, and a team that answers.',
  className = '',
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const still = useReducedMotion()
  const n = items.length
  const running = inView && !paused && !still && n > 1

  useEffect(() => {
    if (!running) return undefined
    const t = setTimeout(() => setActive((a) => (a + 1) % n), HOLD)
    return () => clearTimeout(t)
  }, [running, active, n])

  return (
    <section ref={ref} className={`${styles.section} ${className}`}>
      <div className={styles.intro}>
        <Reveal as="p" className="h5 eyebrow">{label}</Reveal>
        <SplitText as="h2" text={title} className="t-section" />
        <Reveal as="p" delay={0.1} className={styles.lead}>{lead}</Reveal>

        <Reveal as="ul" delay={0.15} className={styles.names}>
          {items.map((t, i) => (
            <li key={t.name}>
              <button type="button" onClick={() => setActive(i)} aria-current={i === active} className={i === active ? styles.on : ''}>
                <strong>{t.name}</strong>
                <small>{roleOf(t)}</small>
              </button>
              {i === active && (
                <span
                  key={`${active}-${running}`}
                  className={styles.bar}
                  style={running ? { animationDuration: `${HOLD}ms` } : { animation: 'none', transform: 'none' }}
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </Reveal>
      </div>

      <Reveal delay={0.1} className={styles.deckWrap}>
        <div
          className={styles.deck}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {items.map((t, i) => {
            const depth = (i - active + n) % n
            const front = depth === 0
            return (
              <motion.figure
                key={t.name}
                className={`${styles.card} ${front ? '' : depth % 2 ? styles.navy : styles.accent}`}
                initial={false}
                animate={pose(depth)}
                transition={{ duration: 0.7, ease: ease.outQuart }}
                style={{ zIndex: n - depth, pointerEvents: depth > 2 ? 'none' : 'auto' }}
                aria-hidden={!front}
                onClick={() => setActive(front ? (active + 1) % n : i)}
              >
                <div className={styles.cardTop}>
                  <span className={styles.stars} role="img" aria-label="5 out of 5 stars">★★★★★</span>
                  <span className={styles.mark} aria-hidden="true">”</span>
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className={styles.avatar} aria-hidden="true">{initials(t.name)}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{roleOf(t)}</small>
                  </span>
                </figcaption>
              </motion.figure>
            )
          })}
        </div>

        <div className={styles.dots}>
          {items.map((t, i) => (
            <button key={t.name} type="button" onClick={() => setActive(i)} aria-label={`Show quote from ${t.name}`} aria-current={i === active} className={i === active ? styles.on : ''} />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
