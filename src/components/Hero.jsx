import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { company } from '../data/content'
import { images } from '../data/images'
import { PillButton } from '../ui/Buttons'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './Hero.module.css'

const facts = [
  ['1998', 'Established'],
  ['ISO 9001:2015', 'Certified'],
  ['100+', 'Machines'],
  ['±0.005 mm', 'Tolerance'],
]

/** Machining clips that play one after another and cross fade. With reduced motion only the first frame shows. */
function Reel({ clips }) {
  const [active, setActive] = useState(0)
  const refs = useRef([])
  const still = useReducedMotion()

  useEffect(() => {
    if (still) return
    refs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else {
        // Let the outgoing clip finish its fade before it stops.
        setTimeout(() => i !== active && v.pause(), 1200)
      }
    })
  }, [active, still])

  return (
    <div className={styles.media} aria-hidden="true">
      {clips.map((c, i) => (
        <video
          key={c.src}
          ref={(el) => { refs.current[i] = el }}
          className={i === active ? styles.on : ''}
          src={c.src}
          poster={c.poster}
          muted
          playsInline
          loop={clips.length === 1}
          preload={i === 0 ? 'auto' : 'metadata'}
          onEnded={() => setActive((a) => (a + 1) % clips.length)}
        />
      ))}
    </div>
  )
}

/** Home opener: full screen machining video under a navy wash, headline and actions on the left, key facts along the bottom edge. */
export default function Hero() {
  return (
    <section className={styles.hero} data-header="light">
      <Reel clips={images.heroClips} />

      <div className={styles.body}>
        <Reveal as="p" immediate delay={0.1} className={styles.since}>Precision engineering · Since 1998</Reveal>
        <h1 className={styles.title} aria-label="Precision machined components, from prototype to volume.">
          <SplitText as="span" text="Precision machined components," immediate delay={0.15} />
          <SplitText as="span" text="from prototype to volume." immediate delay={0.36} className={styles.warm} />
        </h1>
        <Reveal as="p" immediate delay={0.6} className={styles.lead}>
          A leading manufacturer of precision engineering components for automotive, aerospace, defence and industrial machinery.
        </Reveal>
        <Reveal immediate delay={0.72} className={styles.cta}>
          <PillButton href="/contact">Request a Quote</PillButton>
          <a href={company.phoneHref} className={styles.ghost}>Call {company.phone}</a>
        </Reveal>
      </div>

      <Reveal as="dl" immediate delay={0.9} className={styles.facts}>
        {facts.map(([t, s]) => <div key={t}><dt>{t}</dt><dd>{s}</dd></div>)}
      </Reveal>
    </section>
  )
}
