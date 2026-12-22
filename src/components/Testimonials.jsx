import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal, ease } from './Motion'
import SectionHead from './SectionHead'

const initials = (name) => name.replace(/\(.*?\)/g, '').replace(/^(Colonel|Mr\.|Ms\.)\s/, '').split(' ').filter(Boolean).map((p) => p[0]).join('').slice(0, 2)
const swipe = {
  enter: (d) => ({ opacity: 0, x: d * 60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
  exit: (d) => ({ opacity: 0, x: d * -60, transition: { duration: 0.22 } }),
}
const roleOf = (p) => (p.company ? `${p.role}, ${p.company}` : p.role)

/** Heading and a list of people on the left, the chosen quote on a stacked navy card on the right (Home and Clientele). */
export default function Testimonials({
  items,
  eyebrow = 'Testimonials',
  title = ["What it's like to work", ['with Gajanan Precision.', 'accent']],
  className = 'section--white',
  long = false,
}) {
  const [[i, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const ms = 3000
  const t = items[i]
  const go = (d) => setState(([n]) => [(n + d + items.length) % items.length, d])
  const pick = (n) => n !== i && setState([n, n > i ? 1 : -1])

  // auto-swipe to the next card every 3s, looping; pauses while hovered
  useEffect(() => {
    if (paused) return
    const id = setTimeout(() => go(1), ms)
    return () => clearTimeout(id)
  }, [i, paused, items.length])

  return (
    <section className={`section ${className} tm4${long ? ' tm4--long' : ''}`}>
      <div className="container tm4__inner" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="tm4__side">
          <SectionHead eyebrow={eyebrow} title={title} />
          <Reveal className="tm4__list" y={24} delay={0.1}>
            <div role="tablist" aria-label="Testimonials">
              {items.map((p, n) => (
                <button key={p.name} type="button" role="tab" aria-selected={n === i} className={`tm4__row${n === i ? ' is-on' : ''}`} onClick={() => pick(n)}>
                  <span className="tm4__name">{p.name}</span>
                  <span className="tm4__role">{roleOf(p)}</span>
                  {n === i && (
                    <motion.i
                      key={`${i}-${paused}`}
                      className="tm4__timer"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0 : 1 }}
                      transition={{ duration: paused ? 0.3 : ms / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="tm4__deck" y={40} delay={0.15}>
          <span className="tm4__back tm4__back--2" aria-hidden="true" />
          <span className="tm4__back tm4__back--1" aria-hidden="true" />
          <article className="tm4__card" aria-live="polite">
            <div className="tm4__top">
              <span className="tm4__stars" aria-label="Five star review">
                {[0, 1, 2, 3, 4].map((k) => <Star key={k} size={18} fill="currentColor" strokeWidth={0} />)}
              </span>
              <Quote className="tm4__mark" size={34} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={i}
                className="tm4__body"
                custom={dir}
                variants={swipe}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <blockquote className="tm4__quote">&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="tm4__foot">
                  <span className="tm4__avatar">{initials(t.name)}</span>
                  <span className="tm4__who"><strong>{t.name}</strong><small>{roleOf(t)}</small></span>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="tm4__nav">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft size={17} /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight size={17} /></button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
