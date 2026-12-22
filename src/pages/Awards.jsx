import { Award as AwardIcon } from 'lucide-react'
import { awardsIntro, certifications, awards, highlights, awardsCommitment, awardsStats } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import { Reveal, Stagger, Item, Counter, SplitText, Eyebrow, spotlight } from '../components/Motion'

/** Gauge-style certification seal; rotates on card hover. */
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

export default function Awards() {
  return (
    <>
      <PageHero
        crumb="Awards"
        title={['Awards &', ['Recognition', 'accent']]}
        sub="Celebrating excellence and commitment to quality"
        img="/assets/hero/banner-3.webp"
        imgAlt="Pinnacle CNC vertical machining center"
        foot={['15+ Awards', '6 International Certifications', '30+ Years of Excellence']}
      />

      <section className="section section--white">
        <div className="container grid-2">
          <div>
            <Eyebrow>Recognition</Eyebrow>
            <SplitText className="h2" lines={['Recognition', ['of Excellence', 'accent']]} />
          </div>
          <Reveal className="prose"><p>{awardsIntro}</p></Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Certifications" title={['Certified to', ['global standards.', 'accent']]} split />
          <Stagger className="grid-3" gap={0.08}>
            {certifications.map((c) => (
              <Item key={c.code} className="card spot cert" onMouseMove={spotlight}>
                <Seal />
                <div className="cert__code">{c.code}</div>
                <div className="cert__body">{c.body}</div>
                <div className="cert__since">{c.since}</div>
                <p>{c.text}</p>
                <span className="card__bar" />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Awards & Honours" title={['A decade of', ['honours.', 'accent']]} />
          <div className="award-list">
            {awards.map((a) => (
              <Reveal key={a.year + a.title} className="award" amount={0.4}>
                <div className="award__year">{a.year}</div>
                <div>
                  <h3 className="h3">{a.title}</h3>
                  <div className="award__by">{a.by}</div>
                </div>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Recognition Highlights" title={['Beyond the', ['trophies.', 'accent']]} />
          <Stagger className="grid-4">
            {highlights.map((h) => (
              <Item key={h.title} className="card spot" onMouseMove={spotlight}>
                <span className="card__icon"><Icon name={h.icon} /></span>
                <h3 className="h3">{h.title}</h3>
                <p>{h.text}</p>
                <span className="card__bar" />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--dark-2">
        <div className="container grid-2">
          <div>
            <Eyebrow>Our Commitment to Excellence</Eyebrow>
            <SplitText className="h2" lines={['Raising the bar,', ['every year.', 'accent']]} />
          </div>
          <div>
            <Reveal className="prose">{awardsCommitment.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}</Reveal>
            <Reveal className="stats stats--3" delay={0.1} style={{ marginTop: 44 }}>
              {awardsStats.map((s) => (
                <div className="stat" key={s.label}>
                  <Counter value={s.value} suffix={s.suffix} />
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
