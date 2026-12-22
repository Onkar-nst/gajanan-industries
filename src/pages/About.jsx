import { useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Telescope, Target, Maximize2 } from 'lucide-react'
import { history, milestones, vision, mission, team, coreValues } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Lightbox from '../components/Lightbox'
import Icon from '../components/Icon'
import { Reveal, Stagger, Item, Eyebrow, SplitText, spotlight, ease } from '../components/Motion'

function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <div className="timeline" ref={ref}>
      <div className="timeline__rail"><motion.div className="timeline__fill" style={{ scaleY: fill }} /></div>
      {milestones.map((m, n) => (
        <div className="tl-item" key={m.year}>
          <motion.div
            className="tl-item__year"
            initial={{ opacity: 0, x: n % 2 ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease }}
          >
            {m.year}
          </motion.div>
          <motion.span
            className="tl-item__dot"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
          />
          <motion.div
            className="tl-item__card"
            initial={{ opacity: 0, x: n % 2 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            <h3 className="h3">{m.title}</h3>
            <p>{m.text}</p>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

export default function About() {
  const [org, setOrg] = useState(null)
  return (
    <>
      <PageHero
        crumb="About Us"
        title={['About', ['Us', 'accent']]}
        sub="Learn about our journey, values, and commitment to excellence"
        img="/assets/machines/machine-2.webp"
        imgAlt="Gajanan Precision Industries shop floor"
        foot={['Established 1998', 'Vasai East, Maharashtra', 'Precision Engineering']}
      />

      <section className="section section--white">
        <div className="container grid-2">
          <div>
            <Eyebrow>Our History</Eyebrow>
            <Reveal>
              <SplitText className="h2" lines={['From a small workshop', ['to a modern plant.', 'accent']]} />
              <div className="welcome__est">
                <strong>1998</strong>
                <span>Year established in<br />Vasai, Maharashtra</span>
              </div>
            </Reveal>
          </div>
          <Reveal className="prose" delay={0.1}>
            <p>{history}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--white" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHead eyebrow="Key Milestones" title={['Three decades,', ['one direction.', 'accent']]} center />
          <Timeline />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="vm-grid">
            <Reveal className="vm-panel">
              <span className="card__icon"><Telescope size={24} strokeWidth={1.6} /></span>
              <h2 className="h2">Our Vision</h2>
              {vision.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
            </Reveal>
            <Reveal className="vm-panel" delay={0.12}>
              <span className="card__icon"><Target size={24} strokeWidth={1.6} /></span>
              <h2 className="h2">Our Mission</h2>
              <Stagger as="ol" className="mission-list" gap={0.07}>
                {mission.map((m) => (
                  <Item as="li" key={m.title}>
                    <div><strong>{m.title}</strong><span>{m.text}</span></div>
                  </Item>
                ))}
              </Stagger>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Top Management" title={['The people', ['behind the precision.', 'accent']]} split />
          <Stagger className="grid-4" gap={0.1}>
            {team.map((t) => (
              <Item key={t.name} className="team-card">
                <div className="team-card__media"><img src={t.img} alt={t.name} loading="lazy" /></div>
                <div className="team-card__body">
                  <h3 className="h3">{t.name}</h3>
                  <p>{t.role}</p>
                </div>
              </Item>
            ))}
          </Stagger>

          <Reveal>
            <button className="org" onClick={() => setOrg(0)} aria-label="Open organisation chart">
              <span className="org__hint"><Maximize2 size={13} /> Organisation Chart</span>
              <img src="/assets/misc/org-chart.webp" alt="Gajanan Precision Industries organisation chart" loading="lazy" />
            </button>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Our Core Values" title={['What we', ['stand for.', 'accent']]} />
          <Stagger className="grid-3">
            {coreValues.map((c) => (
              <Item key={c.title} className="card spot" onMouseMove={spotlight}>
                <span className="card__icon"><Icon name={c.icon} /></span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
                <span className="card__bar" />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <Lightbox
        items={[{ src: '/assets/misc/org-chart.webp', title: 'Organisation Chart', meta: 'Scroll to explore' }]}
        index={org}
        onChange={setOrg}
        onClose={() => setOrg(null)}
        scrollable
      />
    </>
  )
}
