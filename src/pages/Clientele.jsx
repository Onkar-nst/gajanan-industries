import {
  clienteleIntro, clienteleStats, industries, notableClients, clientTestimonials, partnership,
} from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import { Reveal, Stagger, Item, Counter, RevealImage, SplitText, Eyebrow, spotlight } from '../components/Motion'

const initials = (name) => name.replace(/\(.*?\)/g, '').replace(/^(Colonel|Mr\.|Ms\.)\s/, '').split(' ').filter(Boolean).map((p) => p[0]).join('').slice(0, 2)

export default function Clientele() {
  return (
    <>
      <PageHero
        crumb="Clientele"
        title={['Our', ['Clientele', 'accent']]}
        sub="Trusted by leading companies across multiple industries"
        img="/assets/machines/machine-1.webp"
        imgAlt="Quality inspection at Gajanan Precision Industries"
        foot={['100+ Active Clients', '15+ Industries', '98% Retention']}
      />

      <section className="section section--white">
        <div className="container grid-2">
          <div>
            <Eyebrow>Partnerships</Eyebrow>
            <SplitText className="h2" lines={['Serving Excellence', ['Across Industries', 'accent']]} />
          </div>
          <div>
            <Reveal className="prose"><p>{clienteleIntro}</p></Reveal>
            <Reveal className="stats" delay={0.1} style={{ marginTop: 44 }}>
              {clienteleStats.map((s) => (
                <div className="stat" key={s.label}>
                  <Counter value={s.value} suffix={s.suffix} />
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Industries We Serve" title={['Components for', ['every sector.', 'accent']]} split
            lead="From two wheelers to aircraft, our components work inside the machines that keep industry moving." />
          <Stagger className="grid-4" gap={0.06}>
            {industries.map((c) => (
              <Item key={c.title} className="card spot industry" onMouseMove={spotlight}>
                <span className="card__icon"><Icon name={c.icon} /></span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
                <span className="card__bar" />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Notable Clients" title={['In good', ['company.', 'accent']]} />
          <Stagger className="grid-4" gap={0.1}>
            {notableClients.map((s) => (
              <Item key={s.sector} className="sector">
                <h3 className="h3">{s.sector} <small>{String(s.clients.length).padStart(2, '0')}</small></h3>
                <ul>{s.clients.map((c) => <li key={c}>{c}</li>)}</ul>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="What Our Clients Say" title={['Words from', ['our partners.', 'accent']]} />
          <div className="tm-layout">
            <div className="tm-aside">
              <RevealImage src="/assets/machines/machine-2.webp" alt="Gajanan Precision Industries production floor" />
            </div>
            <Stagger className="tm-grid" gap={0.08}>
              {clientTestimonials.map((t) => (
                <Item key={t.name} className="card spot tm-card" onMouseMove={spotlight}>
                  <div>
                    <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                    <blockquote style={{ marginTop: 16 }}>&ldquo;{t.quote}&rdquo;</blockquote>
                  </div>
                  <div className="tm-card__who">
                    <span className="avatar">{initials(t.name)}</span>
                    <div><strong>{t.name}</strong><span>{t.role}<br />{t.company}</span></div>
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Our Partnership Approach" title={['How we', ['work with you.', 'accent']]} split />
          <Stagger className="steps" gap={0.08}>
            {partnership.map((p, n) => (
              <Item key={p.title} className="step">
                <span className="step__n">Step {n + 1}</span>
                <Icon name={p.icon} size={26} />
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
