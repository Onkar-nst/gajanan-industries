import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  Telescope, Target, Maximize2, ArrowLeft, ArrowRight, CalendarDays, MapPin, ShieldCheck, Factory,
  BadgeCheck, Lightbulb, Handshake, Users, Leaf, Gauge,
} from 'lucide-react'
import { history, milestones, vision, mission, team, coreValues } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Lightbox from '../components/Lightbox'
import Icon from '../components/Icon'
import Dial from '../components/Dial'
import { Reveal, Stagger, Item, Eyebrow, SplitText, spotlight } from '../components/Motion'

const missionIcons = [BadgeCheck, Lightbulb, Handshake, Users, Leaf, Gauge]

/* Milestones: a horizontally scrolling track of year cards inside a navy panel. */
function Milestones() {
  const track = useRef(null)
  const panel = useRef(null)
  const { scrollXProgress } = useScroll({ container: track })
  const bar = useSpring(scrollXProgress, { stiffness: 160, damping: 30 })
  const { scrollYProgress } = useScroll({ target: panel, offset: ['start end', 'end start'] })
  const rot = useTransform(scrollYProgress, [0, 1], [-60, 60])
  const step = (d) => {
    const t = track.current
    if (!t) return
    const card = t.querySelector('.ms__card')
    t.scrollBy({ left: d * ((card?.offsetWidth || 320) + 16), behavior: 'smooth' })
  }
  return (
    <section className="section section--white">
      <div className="container">
        <div className="ms" ref={panel}>
          <motion.div className="ms__dial" style={{ rotate: rot }} aria-hidden="true"><Dial ticks={90} every={9} opacity={0.2} /></motion.div>
          <div className="ms__head">
            <div>
              <Eyebrow>Key Milestones</Eyebrow>
              <SplitText className="h2" lines={['Three decades,', ['one direction.', 'accent']]} />
            </div>
            <div className="ms__nav">
              <button type="button" aria-label="Previous milestone" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
              <button type="button" aria-label="Next milestone" onClick={() => step(1)}><ArrowRight size={18} /></button>
            </div>
          </div>
          <Stagger className="ms__track" gap={0.08}>
            <div ref={track} className="ms__scroller" data-lenis-prevent>
              {milestones.map((m) => (
                <Item key={m.year} className="ms__card spot" onMouseMove={spotlight}>
                  <span className="ms__year">{m.year}</span>
                  <i className="ms__dot" aria-hidden="true" />
                  <h3 className="h3">{m.title}</h3>
                  <p>{m.text}</p>
                </Item>
              ))}
            </div>
          </Stagger>
          <div className="ms__progress" aria-hidden="true"><motion.i style={{ scaleX: bar }} /></div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  const [org, setOrg] = useState(null)
  return (
    <>
      <PageHero
        crumb="About Us"
        title={['Three decades of', ['precision engineering.', 'accent']]}
        chips={[[CalendarDays, 'Established 1998'], [MapPin, 'Vasai East, Maharashtra'], [ShieldCheck, 'ISO 9001:2015 Certified']]}
        img="/assets/machines/machine-2.webp"
        imgAlt="Feeler FV 800 vertical machining center at the Gajanan Precision plant"
        tag={<><Factory size={14} /> Our Vasai plant</>}
      />

      {/* history */}
      <section className="section section--paper">
        <div className="container story">
          <div className="story__head">
            <Eyebrow>Our History</Eyebrow>
            <SplitText className="h2" lines={['From a small workshop', ['to a modern plant.', 'accent']]} />
          </div>
          <Reveal className="story__body" delay={0.1}>
            <p>{history}</p>
          </Reveal>
        </div>
      </section>

      <Milestones />

      {/* vision and mission */}
      <section className="section section--paper">
        <div className="container vm3">
          <Reveal className="vm3__vision" y={50}>
            <span className="touch__ring" aria-hidden="true" />
            <span className="touch__ring touch__ring--2" aria-hidden="true" />
            <span className="vm3__icon"><Telescope size={24} strokeWidth={1.6} /></span>
            <Eyebrow>Our Vision</Eyebrow>
            <p className="vm3__lead">{vision[0]}</p>
            <p>{vision[1]}</p>
          </Reveal>
          <Reveal className="vm3__mission" delay={0.12} y={50}>
            <div className="vm3__mhead">
              <span className="vm3__icon vm3__icon--soft"><Target size={24} strokeWidth={1.6} /></span>
              <div>
                <Eyebrow>Our Mission</Eyebrow>
                <h2 className="h3 vm3__title">What drives us every day</h2>
              </div>
            </div>
            <Stagger as="ul" className="vm3__list" gap={0.06}>
              {mission.map((m, n) => {
                const I = missionIcons[n % missionIcons.length]
                return (
                  <Item as="li" key={m.title}>
                    <span className="vm3__mi"><I size={18} strokeWidth={1.7} /></span>
                    <div><strong>{m.title}</strong><span>{m.text}</span></div>
                  </Item>
                )
              })}
            </Stagger>
          </Reveal>
        </div>
      </section>

      {/* team */}
      <section className="section section--white">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Top Management" title={['The people', ['behind the precision.', 'accent']]} />
            <Reveal delay={0.15}>
              <button type="button" className="btn btn--ghost" onClick={() => setOrg(0)}>
                <Maximize2 size={16} /> Organisation chart
              </button>
            </Reveal>
          </div>
          <Stagger className="team3" gap={0.1}>
            {team.map((t) => (
              <Item key={t.name} className="team3__card">
                <div className="team3__media">
                  <span className="team3__ring" aria-hidden="true"><Dial ticks={60} every={5} opacity={0.35} /></span>
                  <img src={t.img} alt={t.name} loading="lazy" />
                </div>
                <div className="team3__body">
                  <h3>{t.name}</h3>
                  <p>{t.role}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* core values */}
      <section className="section section--white" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="dpanel">
            <div className="dpanel__head">
              <Eyebrow>Our Core Values</Eyebrow>
              <SplitText className="h2" lines={['What we', ['stand for.', 'accent']]} />
            </div>
            <Stagger className="values" gap={0.08}>
              {coreValues.map((c) => (
                <Item key={c.title} className="value spot" onMouseMove={spotlight}>
                  <span className="value__icon"><Icon name={c.icon} size={24} strokeWidth={1.5} /></span>
                  <div>
                    <h3 className="h3">{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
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
