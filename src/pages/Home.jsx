import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'motion/react'
import {
  clientLogos, commitments, company, coreServices, facilityStats, faqs, homeTestimonials, industries, isShown, productCategories, welcome,
} from '../data/content'
import { images } from '../data/images'
import { indiaMap } from '../data/indiaMap'
import { ease } from '../lib/motion'
import Hero from '../components/Hero'
import LogoWall from '../components/LogoWall'
import SplitFeature from '../components/SplitFeature'
import Testimonials from '../components/Testimonials'
import { ArrowButton, Badge, UnderlineLink } from '../ui/Buttons'
import Photo from '../ui/Photo'
import { DragRow } from '../ui/DragRow'
import Head from '../ui/Head'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import Stats from '../ui/Stats'
import styles from './Home.module.css'

/* ---------------------------------------------------------------- products */

const productPicks = { 'engine-components': 2, forks: 3, levers: 2, shafts: 1, 'transmission-components': 1 }

function Products() {
  // While the products page is hidden the tiles are plain cards and the "view all" tile is left out.
  const linked = isShown('/products')
  return (
    <section className={styles.products} aria-labelledby="products-title">
      <h2 id="products-title" className="sr-only">Our products</h2>
      <DragRow label="Products" trackClassName={styles.track}>
        {productCategories.map((c, i) => {
          const inner = (
            <>
              <span className={styles.cardTop}>
                <small>{String(i + 1).padStart(2, '0')}</small>
                <small>{c.items.length} designs</small>
              </span>
              <img src={`/assets/products/${c.slug}/${productPicks[c.slug]}.webp`} alt="" loading="lazy" draggable={false} />
              <span className={styles.cardFoot}>
                <h3 className="h4">{c.name}</h3>
                {linked && <i aria-hidden="true">→</i>}
              </span>
            </>
          )
          return (
            <Reveal key={c.slug} delay={i * 0.08} amount={0.05} className={styles.card}>
              {linked
                ? <Link to={`/products?category=${c.slug}`} draggable={false}>{inner}</Link>
                : <div className={styles.cardBox}>{inner}</div>}
            </Reveal>
          )
        })}
        {linked && (
          <Reveal delay={0.4} amount={0.05} className={`${styles.card} ${styles.cardCta}`}>
            <Link to="/products" draggable={false}>
              <span className={styles.cardTop}><small>All products</small></span>
              <strong>See the full product range</strong>
              <span className={styles.cardFoot}>
                <h3 className="h4">View all products</h3>
                <i aria-hidden="true">→</i>
              </span>
            </Link>
          </Reveal>
        )}
      </DragRow>
    </section>
  )
}

/* ---------------------------------------------------------------- machines */

const machineKinds = ['Vertical Machining Center', 'CNC Machining Center', 'Vertical Machining Center']

function Machines() {
  return (
    <section className={styles.machines}>
      <Head label="Core Services" title="Machines that make the difference">
        <ArrowButton href="/contact">Enquire about machining</ArrowButton>
      </Head>
      <div className={styles.machineRow}>
        {coreServices.map((m, n) => (
          <Reveal as="article" key={m.title} delay={n * 0.1} amount={0.1} className={styles.machine}>
            <Photo src={images.machines[n]} alt="" sizes="(max-width: 690px) 80vw, (max-width: 999px) 50vw, 30vw" className={styles.machineImg} />
            <div className={styles.machineTop}>
              <p>{machineKinds[n]}</p>
              <h3 className="h3">{m.title}</h3>
            </div>
            <ul>{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------- motto and commitment */

function Principles() {
  return (
    <section className={`${styles.band} ${styles.principles}`}>
      <div className={styles.creed}>
        <Reveal as="p" className={styles.kicker}>Our Motto</Reveal>
        <SplitText as="h2" text={company.motto} className={styles.mottoText} />
        <Reveal as="p" delay={0.15} className={styles.creedNote}>
          The motto is a promise we keep through four commitments, on every drawing and every batch.
        </Reveal>
      </div>
      <div>
        <Reveal as="p" className={styles.kicker}>Our Commitment</Reveal>
        <ol className={styles.commitList}>
          {commitments.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} amount={0.1}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- made in india */

function IndiaMap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const { w, h, dots, pin } = indiaMap
  return (
    <div ref={ref} className={`imap${inView ? ' is-in' : ''}`}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Map of India with Vasai, Maharashtra marked">
        {dots.map(([x, y], n) => (
          <circle key={n} cx={x} cy={y} r="0.6" style={{ animationDelay: `${(Math.hypot(x - pin[0], y - pin[1]) * 0.018).toFixed(3)}s` }} />
        ))}
        <g transform={`translate(${pin[0]} ${pin[1]})`}>
          <circle className="imap__ring" r="2" />
          <circle className="imap__ring imap__ring--2" r="2" />
          <circle className="imap__dot" r="1.5" />
        </g>
      </svg>
      <div className="imap__label" style={{ left: `${(pin[0] / w) * 100}%`, top: `${(pin[1] / h) * 100}%` }}>
        <strong>Vasai East</strong><small>Maharashtra</small>
      </div>
    </div>
  )
}

function MadeInIndia() {
  return (
    <section className={`section paper ${styles.band} ${styles.india}`}>
      <div>
        <Reveal as="p" className="h5 eyebrow">Made in India</Reveal>
        <SplitText as="h2" text="Engineered in Vasai, trusted across sectors" className="t-section" />
        <Reveal className={`badges ${styles.sectors}`}>
          {industries.map((x) => <Badge key={x.title}>{x.title.replace(' & ', ' and ')}</Badge>)}
        </Reveal>
        <Reveal className={styles.address}>
          <p className="t-lead">{company.address}</p>
          <UnderlineLink href={company.mapLink}>Get directions</UnderlineLink>
        </Reveal>
      </div>
      <IndiaMap />
    </section>
  )
}

/* --------------------------------------------------------------------- faq */

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className={`section ${styles.faq}`}>
      <div className={styles.faqIntro}>
        <div className={styles.sticky}>
          <Reveal as="p" className="h5 eyebrow">FAQs</Reveal>
          <SplitText as="h2" text="Got questions? We’ve got answers." className="t-section" />
          <Reveal className={styles.machinesCta}><ArrowButton href="/contact">Ask us anything</ArrowButton></Reveal>
        </div>
      </div>
      <Reveal as="ul" amount={0.1}>
        {faqs.map((f, n) => {
          const on = open === n
          return (
            <li key={f.q} className={styles.faqItem}>
              <h3>
                <button type="button" onClick={() => setOpen(on ? -1 : n)} aria-expanded={on} aria-controls={`faq-${n}`}>
                  {f.q}
                  <span className={`${styles.plus} ${on ? styles.minus : ''}`} aria-hidden="true" />
                </button>
              </h3>
              <motion.div id={`faq-${n}`} initial={false} animate={{ height: on ? 'auto' : 0, visibility: on ? 'visible' : 'hidden' }} transition={{ duration: 0.6, ease: ease.outQuart }} className={styles.faqBody}>
                <p className="t-lead">{f.a}</p>
              </motion.div>
            </li>
          )
        })}
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />

      <div className={styles.home}>
        <SplitFeature
          id="intro"
          label="About Gajanan"
          heading="Welcome to Gajanan Precision Industries"
          body={welcome[0]}
          large={{ src: images.introLarge, alt: 'Milling cutter above a machined steel blank' }}
          small={{ src: images.introSmall, alt: 'Machined components resting on an engineering drawing' }}
        >
          <Stats items={facilityStats.map((s) => ({ value: s.display || `${s.value.toLocaleString('en-IN')}${s.suffix}`, label: s.label }))} />
          {isShown('/about') && <Reveal className={styles.more}><ArrowButton href="/about">Read more</ArrowButton></Reveal>}
        </SplitFeature>

        <Products />
        <Machines />
        <Principles />
        <MadeInIndia />
        <Testimonials items={homeTestimonials} />

        <section className={`section paper ${styles.band}`} aria-label={`${clientLogos.length} client logos`}>
          <Head label="Our Trusted Clients" title="Trusted by industry leaders" center />
          <LogoWall />
        </section>

        <Faq />
      </div>
    </>
  )
}
