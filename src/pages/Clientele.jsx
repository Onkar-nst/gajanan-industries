import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Car, Plane, Shield, Handshake, Building2 } from 'lucide-react'
import {
  clienteleIntro, clienteleStats, industries, notableClients, clientTestimonials, partnership, clientLogos,
} from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Testimonials from '../components/Testimonials'
import { Reveal, Stagger, Item, Counter, SplitText, Eyebrow, spotlight, ease } from '../components/Motion'

const tidy = (s) => s.replace(/ & /g, ' and ')

function Sectors() {
  const [s, setS] = useState(0)
  const sector = notableClients[s]
  return (
    <div className="sectors">
      <LayoutGroup id="sectors">
        <div className="sectors__tabs" role="tablist" aria-label="Client sectors">
          {notableClients.map((x, n) => (
            <button key={x.sector} role="tab" aria-selected={n === s} className={`sectors__tab${n === s ? ' active' : ''}`} onClick={() => setS(n)}>
              {n === s && <motion.span layoutId="sector-bg" className="sectors__bg" transition={{ duration: 0.5, ease }} />}
              <span>{tidy(x.sector)}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <AnimatePresence mode="wait">
        <motion.ul
          key={s}
          className="sectors__list"
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          variants={{ show: { transition: { staggerChildren: 0.035 } } }}
        >
          {sector.clients.map((c) => (
            <motion.li key={c} className="ichip" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } }}>
              <Building2 size={15} strokeWidth={1.7} />
              {tidy(c)}
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  )
}

export default function Clientele() {
  const rows = [clientLogos.slice(0, 12), clientLogos.slice(12)]
  return (
    <>
      <PageHero
        crumb="Clientele"
        title={['Trusted across', ['every industry.', 'accent']]}
        chips={[[Car, 'Automotive'], [Plane, 'Aerospace'], [Shield, 'Defense']]}
        img="/assets/machines/machine-1.webp"
        imgAlt="Pinnacle PK 650S vertical machining center at the Gajanan Precision plant"
        tag={<><Handshake size={14} /> Long term partnerships</>}
      />

      <section className="section section--white">
        <div className="container story">
          <div className="story__head">
            <Eyebrow>Partnerships</Eyebrow>
            <SplitText className="h2" lines={['Serving excellence', ['across industries.', 'accent']]} />
          </div>
          <div className="story__body">
            <Reveal delay={0.1}><p>{clienteleIntro}</p></Reveal>
            <Stagger className="stats kpis kpis--3" gap={0.1}>
              {clienteleStats.slice(0, 3).map((x) => (
                <Item key={x.label} className="kpi">
                  <Counter value={x.value} suffix={x.suffix} />
                  <span className="kpi__label">{x.label}</span>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Industries We Serve" title={['Components for', ['every sector.', 'accent']]} />
          <Stagger className="tiles tiles--4" gap={0.06}>
            {industries.map((x) => (
              <Item key={x.title} className="dept__card tile spot" onMouseMove={spotlight}>
                <span className="dept__icon"><Icon name={x.icon} size={24} strokeWidth={1.6} /></span>
                <h3 className="h3">{tidy(x.title)}</h3>
                <p>{x.text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Notable Clients" title={['In good', ['company.', 'accent']]} center />
        </div>
        {rows.map((row, r) => (
          <div key={r} className={`marquee${r ? ' marquee--reverse' : ''}`}>
            <div className="marquee__track">
              {[...row, ...row].map((src, n) => (
                <div className="logo-tile" key={n} aria-hidden={n >= row.length}>
                  <img src={src} alt={n < row.length ? 'Client logo' : ''} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="container">
          <Reveal className="dpanel dpanel--sectors" y={50}>
            <Sectors />
          </Reveal>
        </div>
      </section>

      <Testimonials items={clientTestimonials} eyebrow="What Our Clients Say" className="section--paper" long />

      <section className="section section--white">
        <div className="container">
          <div className="flow flow--grid">
            <div className="flow__head">
              <Eyebrow>Our Partnership Approach</Eyebrow>
              <SplitText className="h2" lines={['How we', ['work with you.', 'accent']]} />
            </div>
            <Stagger className="flow__grid" gap={0.1}>
              {partnership.map((x, n) => (
                <Item key={x.title} className="flow__step">
                  <span className="flow__node"><Icon name={x.icon} size={22} strokeWidth={1.6} /><b>{n + 1}</b></span>
                  <h3 className="h3">{x.title}</h3>
                  <p>{x.text}</p>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    </>
  )
}
