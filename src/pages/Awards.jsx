import { motion } from 'motion/react'
import { Award as AwardIcon, ShieldCheck, Plane, Car, Trophy } from 'lucide-react'
import { awardsIntro, certifications, awards, highlights, awardsCommitment, awardsStats } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Dial from '../components/Dial'
import { Reveal, Stagger, Item, Counter, SplitText, Eyebrow, spotlight, ease } from '../components/Motion'

const tidy = (s) => s.replace(/ & /g, ' and ').replace(/ \| /g, '. ')

/** Gauge style certification seal; rotates on card hover. */
function Seal() {
  const ticks = Array.from({ length: 36 })
  return (
    <svg className="cert__seal" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeOpacity=".35" />
      {ticks.map((_, n) => (
        <line key={n} x1="32" y1="3" x2="32" y2={n % 3 === 0 ? 9 : 6} stroke="currentColor" strokeWidth="1.2"
          transform={`rotate(${n * 10} 32 32)`} strokeOpacity={n % 3 === 0 ? 1 : 0.5} />
      ))}
      <circle cx="32" cy="32" r="19" fill="currentColor" fillOpacity=".12" />
      <foreignObject x="20" y="20" width="24" height="24">
        <AwardIcon size={24} strokeWidth={1.6} />
      </foreignObject>
    </svg>
  )
}

/** Hero artwork: a large rotating certification medallion on the dial disc. */
function Medallion() {
  return (
    <div className="medal" aria-hidden="true">
      <motion.div className="medal__ticks" animate={{ rotate: 360 }} transition={{ duration: 60, ease: 'linear', repeat: Infinity }}>
        <Dial ticks={72} every={6} opacity={0.5} len={[2.4, 5]} />
      </motion.div>
      <motion.div
        className="medal__core"
        initial={{ scale: 0.6, opacity: 0, rotate: -40 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.5 }}
      >
        <Trophy size={44} strokeWidth={1.4} />
        <strong>ISO 9001:2015</strong>
        <small>Certified quality</small>
      </motion.div>
    </div>
  )
}

export default function Awards() {
  return (
    <>
      <PageHero
        crumb="Awards"
        title={['Recognition', ['of excellence.', 'accent']]}
        chips={[[ShieldCheck, 'ISO 9001:2015'], [Plane, 'AS9100D'], [Car, 'IATF 16949:2016']]}
        art={<Medallion />}
      />

      <section className="section section--white">
        <div className="container story">
          <div className="story__head">
            <Eyebrow>Recognition</Eyebrow>
            <SplitText className="h2" lines={['Honoured for', ['quality and service.', 'accent']]} />
          </div>
          <div className="story__body">
            <Reveal delay={0.1}><p>{awardsIntro}</p></Reveal>
            <Stagger className="stats kpis kpis--3" gap={0.1}>
              {awardsStats.map((x) => (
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
          <SectionHead eyebrow="Certifications" title={['Certified to', ['global standards.', 'accent']]} />
          <Stagger className="tiles tiles--3" gap={0.08}>
            {certifications.map((c) => (
              <Item key={c.code} className="dept__card tile cert spot" onMouseMove={spotlight}>
                <Seal />
                <div className="cert__code">{c.code}</div>
                <div className="cert__body">{tidy(c.body)}</div>
                <p>{c.text}</p>
                <span className="dept__link"><span>{tidy(c.since)}</span></span>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Awards and Honours" title={['A decade of', ['honours.', 'accent']]} />
          <Stagger className="alist" gap={0.05}>
            {awards.map((a) => (
              <Item key={a.year + a.title} className="alist__row spot" onMouseMove={spotlight}>
                <span className="alist__year">{a.year}</span>
                <div className="alist__main">
                  <h3>{a.title}</h3>
                  <span className="alist__by"><AwardIcon size={14} strokeWidth={1.8} /> {tidy(a.by)}</span>
                </div>
                <p>{a.text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--white" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="dpanel dpanel--split">
            <div className="dpanel__head">
              <Eyebrow>Our Commitment to Excellence</Eyebrow>
              <SplitText className="h2" lines={['Raising the bar,', ['every year.', 'accent']]} />
              <Reveal className="dpanel__prose" delay={0.1}>
                {awardsCommitment.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
              </Reveal>
            </div>
            <Stagger className="values values--1" gap={0.08}>
              {highlights.map((h) => (
                <Item key={h.title} className="value spot" onMouseMove={spotlight}>
                  <span className="value__icon"><Icon name={h.icon} size={24} strokeWidth={1.5} /></span>
                  <div>
                    <h3 className="h3">{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    </>
  )
}
