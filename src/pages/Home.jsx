import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'motion/react'
import {
  ArrowUpRight, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Plus, Minus, Phone, ShieldCheck, Cog, Boxes, MapPin, Navigation, Move, Settings2,
} from 'lucide-react'
import {
  allPages, company, welcome, commitments, coreServices, homeTestimonials, clientLogos, productCategories, industries, faqs,
} from '../data/content'
import { indiaMap } from '../data/indiaMap'
import { Reveal, SplitText, Stagger, Item, Counter, Eyebrow, spotlight, ease } from '../components/Motion'
import SectionHead from '../components/SectionHead'
// import ContactSection from '../components/ContactSection'
import Icon from '../components/Icon'
import Dial from '../components/Dial'
import Testimonials from '../components/Testimonials'

const LatheModel = lazy(() => import('../components/LatheModel'))

/* ------------------------------------------------------------------ hero */

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const dialRot = useTransform(scrollYProgress, [0, 1], [0, 120])
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const bodyY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const up = (d) => ({ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } } })

  return (
    <section className="hero3" ref={ref}>
      <div className="hero3__glow" aria-hidden="true" />
      <div className="container hero3__inner">
        <motion.div className="hero3__body" style={{ y: bodyY }} initial="hidden" animate="show">
          <motion.span className="eyebrow" variants={up(0.3)}>
            <i className="eyebrow__line" />
            Since 1998, Vasai, Maharashtra, India
          </motion.span>
          <SplitText
            as="h1"
            className="hero3__title"
            inView={false}
            delay={0.4}
            lines={[['Precision in Every', ['Detail,', 'accent']], ['Excellence in Every', ['Product.', 'accent']]]}
          />
          <motion.div className="btn-row" variants={up(0.9)}>
            <Link to="/contact" className="btn">Request a Quote <ArrowUpRight size={16} /></Link>
            <a href={company.phoneHref} className="btn btn--ghost"><Phone size={16} /> {company.phone}</a>
          </motion.div>
          <motion.ul className="hero3__feats" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } } }}>
            {[[ShieldCheck, 'ISO 9001:2015', 'Certified quality'], [Cog, 'In house CNC', 'Machining and finishing'], [Boxes, 'Prototype to volume', 'Any batch size']].map(([I, t, s]) => (
              <motion.li key={t} variants={up(0)}>
                <I size={22} strokeWidth={1.6} />
                <span><strong>{t}</strong><small>{s}</small></span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero3__stage"
          style={{ y: stageY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.2 }}
        >
          <div className="hero3__orbit" aria-hidden="true">
            <motion.div className="hero3__dial" style={{ rotate: dialRot }}><Dial opacity={0.22} /></motion.div>
          </div>
          <Suspense fallback={null}><LatheModel /></Suspense>
          <motion.span className="hero3__tag hero3__tag--a" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2, duration: 0.8, ease }}>
            <span className="hero3__live" /> Live CNC turning
          </motion.span>
          <motion.span className="hero3__tag hero3__tag--b" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 0.8, ease }}>
            <Move size={14} /> Drag to rotate
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------ capability strip */

const tickerItems = [
  'CNC Machining', 'Vertical Machining Centers', 'Precision Turning', 'Induction Hardening', 'Laser Cutting',
  'Quality Inspection', 'Automotive', 'Aerospace', 'Defence', 'Industrial Machinery',
]

function Ticker() {
  const row = [...tickerItems, ...tickerItems]
  return (
    <div className="strip" aria-label="Capabilities and industries">
      <div className="strip__track marquee__track" style={{ animationDuration: '55s' }}>
        {row.map((t, n) => (
          <div className="strip__item" key={n} aria-hidden={n >= tickerItems.length}>
            <Cog size={16} strokeWidth={1.6} />{t}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- about */

const aboutOn = allPages.some((p) => p.to === '/about' && p.show)

function About() {
  const ref = useRef(null)
  const [more, setMore] = useState(false)
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bigScale = useTransform(pass, [0, 0.5, 1], [1.14, 1.02, 1])
  const insetY = useTransform(pass, [0, 1], [90, -90])

  return (
    <section className="section section--white about4" ref={ref}>
      <div className="container about4__grid">
        <div className="about4__body">
          <Eyebrow>About Gajanan</Eyebrow>
          <SplitText className="h2" lines={['Welcome to Gajanan', ['Precision Industries', 'accent']]} />
          <Reveal className="prose" delay={0.1}>
            <p>{welcome[0]}</p>
          </Reveal>
          {/* With the About page live the button links to it; until then it opens the rest of the welcome text here. */}
          {!aboutOn && (
            <AnimatePresence initial={false}>
              {more && (
                <motion.div
                  id="about-more"
                  className="prose about4__more"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                >
                  {welcome.slice(1).map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                </motion.div>
              )}
            </AnimatePresence>
          )}
          <Reveal delay={0.15} className="about4__cta">
            {aboutOn ? (
              <Link to="/about" className="btn btn--ghost">Read more <ArrowUpRight size={16} /></Link>
            ) : (
              <button type="button" className="btn btn--ghost" aria-expanded={more} aria-controls="about-more" onClick={() => setMore((m) => !m)}>
                {more ? 'Read less' : 'Read more'} <ChevronDown size={16} style={{ transform: more ? 'rotate(180deg)' : 'none', transition: 'transform 0.4s' }} />
              </button>
            )}
          </Reveal>
          <Stagger className="about4__stats" gap={0.1}>
            {[
              [<Counter value={50000} suffix="+" />, 'Sq. Ft.', 'facility'],
              [<Counter value={100} suffix="+" />, 'Machines', 'in house'],
              [<Counter value={200} suffix="+" />, 'Skilled', 'workers'],
              [<Counter display="24/7" />, 'Round the', 'clock'],
            ].map(([num, a1, a2]) => (
              <Item key={a1} className="about4__stat">
                {num}
                <span>{a1}<br />{a2}</span>
              </Item>
            ))}
          </Stagger>
        </div>

        <div className="about4__media">
          <div className="about4__big">
            <motion.img
              src="/assets/machines/machine-1.webp"
              alt="Pinnacle PK 650S vertical machining center at the Gajanan Precision plant"
              loading="lazy"
              style={{ scale: bigScale }}
            />
          </div>
          <motion.div
            className="about4__inset"
            style={{ y: insetY }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease }}
          >
            <img src="/assets/products/engine-components/4.webp" alt="Precision machined engine component by Gajanan Precision" loading="lazy" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------- products: horizontal rail */

const productsOn = allPages.some((p) => p.to === '/products' && p.show)

const productPicks = {
  'engine-components': '2',
  forks: '3',
  levers: '2',
  shafts: '1',
  'transmission-components': '1',
}

/** Carousel you drag sideways (or swipe); the page itself keeps scrolling normally. */
function useDragScroll() {
  const ref = useRef(null)
  const moved = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let down = false; let startX = 0; let startLeft = 0; let lastX = 0; let lastT = 0; let v = 0
    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      down = true; moved.current = false
      startX = lastX = e.clientX; startLeft = el.scrollLeft; lastT = performance.now(); v = 0
      el.classList.add('is-drag')
    }
    const onMove = (e) => {
      if (!down) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 5) moved.current = true
      el.scrollLeft = startLeft - dx
      const now = performance.now()
      v = (e.clientX - lastX) / Math.max(1, now - lastT)
      lastX = e.clientX; lastT = now
    }
    const onUp = () => {
      if (!down) return
      down = false
      el.classList.remove('is-drag')
      if (Math.abs(v) > 0.2) el.scrollBy({ left: -v * 320, behavior: 'smooth' })
    }
    const onClick = (e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false } }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
    }
  }, [])
  return ref
}

function Products() {
  const scroller = useDragScroll()
  const [hover, setHover] = useState(false)
  const cx = useMotionValue(0)
  const cy = useMotionValue(0)
  const sx = useSpring(cx, { stiffness: 380, damping: 32 })
  const sy = useSpring(cy, { stiffness: 380, damping: 32 })
  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    cx.set(e.clientX - r.left)
    cy.set(e.clientY - r.top)
  }

  return (
    <section className="section section--paper pcar">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Our Products" title={['Components machined', ['to your drawing.', 'accent']]} />
          <Reveal delay={0.15}>
            <Link to={productsOn ? '/products' : '/contact'} className="btn btn--ghost">
              {productsOn ? 'View all products' : 'Request a quote'} <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>

      <div
        className="pcar__wrap"
        onPointerMove={track}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') { track(e); setHover(true) } }}
        onPointerLeave={() => setHover(false)}
      >
        <div ref={scroller} className="pcar__scroller">
          <Stagger className="pcar__track" gap={0.08}>
            {productCategories.map((c) => (
              <Item key={c.slug} className="pcar__item">
                <Link to={productsOn ? `/products?category=${c.slug}` : '/contact'} className="pcar__card" draggable={false} aria-label={productsOn ? `View ${c.name}` : `Enquire about ${c.name}`}>
                  <span className="pcar__img">
                    <img src={`/assets/products/${c.slug}/${productPicks[c.slug]}.webp`} alt={c.name} loading="lazy" draggable={false} />
                  </span>
                  <h3>{c.name}</h3>
                  <p>{c.items.length} designs in production</p>
                </Link>
              </Item>
            ))}
            <Item className="pcar__item">
              <Link to="/contact" className="pcar__card" draggable={false}>
                <span className="pcar__img pcar__img--cta">
                  <Settings2 size={40} strokeWidth={1.4} />
                  <strong>Have a custom part?</strong>
                  <span className="link-arrow">Send a drawing <ArrowRight size={15} /></span>
                </span>
                <h3>Custom components</h3>
                <p>Share your drawing, material and quantity, and we will quote it.</p>
              </Link>
            </Item>
          </Stagger>
        </div>
        <motion.span className={`pcar__cursor${hover ? ' is-on' : ''}`} style={{ x: sx, y: sy }} aria-hidden="true">
          <ChevronLeft size={18} /><ChevronRight size={18} />
        </motion.span>
      </div>
    </section>
  )
}

/* ---------------------- machines: sticky heading left, machines scroll by on the right */

const machineKinds = ['Vertical Machining Center', 'CNC Machining Center', 'Vertical Machining Center']

function MachineItem({ m, n }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  return (
    <article ref={ref} className="mlist__item">
      <motion.div
        className="mlist__img"
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        animate={inView ? { clipPath: 'inset(0 0 0 0%)' } : undefined}
        transition={{ duration: 1.2, ease }}
      >
        <motion.img
          src={m.img}
          alt={`${m.title} at the Gajanan Precision plant`}
          loading="lazy"
          initial={{ scale: 1.2 }}
          animate={inView ? { scale: 1 } : undefined}
          transition={{ duration: 1.6, ease }}
        />
      </motion.div>
      <motion.div
        className="mlist__body"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease, delay: 0.3 }}
      >
        <span className="mlist__kind">{machineKinds[n]}</span>
        <h3>{m.title}</h3>
        <ul className="mlist__specs">
          {m.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <Link to="/contact" className="link-arrow">Enquire about this machine <ArrowUpRight size={15} /></Link>
      </motion.div>
    </article>
  )
}

function Machines() {
  return (
    <section className="section section--white mlist">
      <div className="mlist__grid">
        <div className="mlist__aside">
          <div className="mlist__sticky">
            <SectionHead eyebrow="Core Services" title={['Machines that', ['make the difference.', 'accent']]} />
            <Reveal delay={0.15}>
              <Link to="/contact" className="btn btn--ghost mlist__btn">Enquire about machining <ArrowUpRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
        <div className="mlist__items">
          {coreServices.map((m, n) => <MachineItem key={m.title} m={m} n={n} />)}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- motto + values */

function MottoWord({ word, progress, range, keyWord }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [18, 0])
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)'])
  const under = useTransform(progress, [range[1], Math.min(range[1] + 0.12, 1)], [0, 1])
  return (
    <motion.span className={`w${keyWord ? ' w--key' : ''}`} style={{ opacity, y, filter: blur }}>
      {word}
      {keyWord && <motion.i className="motto__under" style={{ scaleX: under }} />}
    </motion.span>
  )
}

function Motto() {
  const ref = useRef(null)
  const { scrollYProgress: read } = useScroll({ target: ref, offset: ['start 0.8', 'start 0.05'] })
  const x1 = useTransform(read, [0, 1], ['-6%', '0%'])
  const x2 = useTransform(read, [0, 1], ['6%', '0%'])

  const lines = [['Precision', 'in', 'Every', 'Detail,'], ['Excellence', 'in', 'Every', 'Product.']]
  const keys = ['Detail,', 'Product.']
  const total = lines.flat().length
  let n = 0

  return (
    <section className="motto" ref={ref}>

      <div className="container">
        <Eyebrow>Our Motto</Eyebrow>
        <p className="motto__text" aria-label={company.motto}>
          {lines.map((line, li) => (
            <motion.span key={li} className="motto__line" style={{ x: li ? x2 : x1 }}>
              {line.map((w) => {
                const k = n++
                return (
                  <MottoWord
                    key={k}
                    word={w}
                    keyWord={keys.includes(w)}
                    progress={read}
                    range={[(k / total) * 0.85, ((k + 1) / total) * 0.85]}
                  />
                )
              })}
            </motion.span>
          ))}
        </p>

        <div className="motto__values">
          <Reveal className="motto__values-head" y={20}>
            <span>Our Commitment</span>
            <strong>Built on four principles</strong>
          </Reveal>
          <Stagger className="pcards" gap={0.1}>
            {commitments.map((c, i) => (
              <Item key={c.title} className="card pcard spot" onMouseMove={spotlight}>
                <span className="card__bar" />
                <div className="pcard__top">
                  <span className="card__icon"><Icon name={c.icon} size={24} strokeWidth={1.5} /></span>
                  <span className="pcard__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- made in india */

function IndiaMap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const { w, h, dots, pin } = indiaMap
  return (
    <div ref={ref} className={`imap${inView ? ' is-in' : ''}`}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Map of India with Vasai, Maharashtra marked">
        {dots.map(([x, y], n) => {
          const d = Math.hypot(x - pin[0], y - pin[1])
          return <circle key={n} cx={x} cy={y} r="0.6" style={{ animationDelay: `${(d * 0.018).toFixed(3)}s` }} />
        })}
        <g transform={`translate(${pin[0]} ${pin[1]})`}>
          <circle className="imap__ring" r="2" />
          <circle className="imap__ring imap__ring--2" r="2" />
          <circle className="imap__dot" r="1.5" />
        </g>
      </svg>
      <div className="imap__label" style={{ left: `${(pin[0] / w) * 100}%`, top: `${(pin[1] / h) * 100}%` }}>
        <MapPin size={15} />
        <span><strong>Vasai East</strong><small>Maharashtra</small></span>
      </div>
    </div>
  )
}

function MadeInIndia() {
  return (
    <section className="section section--white">
      <div className="container">
        <div className="india">
          <div className="india__body">
            <Eyebrow>Made in India</Eyebrow>
            <SplitText className="h2" lines={['Engineered in Vasai,', ['trusted across sectors.', 'accent']]} />
            <Stagger className="india__chips" gap={0.05}>
              {industries.map((x) => (
                <Item key={x.title} className="ichip">
                  <Icon name={x.icon} size={17} strokeWidth={1.7} />
                  {x.title.replace(' & ', ' and ')}
                </Item>
              ))}
            </Stagger>
            <Reveal className="india__addr" delay={0.2}>
              <MapPin size={18} />
              <div>
                <p>{company.address}</p>
                <a href={company.mapLink} target="_blank" rel="noreferrer" className="link-arrow">Get directions <Navigation size={14} /></a>
              </div>
            </Reveal>
          </div>
          <IndiaMap />
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- testimonials */

/* --------------------------------------------------------------- clients */

function Clients() {
  const rows = [clientLogos.slice(0, 12), clientLogos.slice(12)]
  return (
    <section className="section section--paper">
      <div className="container">
        <SectionHead eyebrow="Our Trusted Clients" title={['Trusted by', ['industry leaders.', 'accent']]} center />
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
    </section>
  )
}

/* ------------------------------------------------------------------- faq */

function Faq() {
  const [a, setA] = useState(0)
  return (
    <section className="section section--white faq2">
      <div className="container faq2__grid">
        <div className="faq2__side">
          <SectionHead eyebrow="FAQs" title={['Got questions?', ["We've got answers.", 'accent']]} />
          <Reveal delay={0.15}>
            <Link to="/contact" className="faq2__ask">Ask us anything <span><ArrowRight size={18} /></span></Link>
          </Reveal>
        </div>

        <Stagger className="faq2__list" gap={0.06} as="ul">
          {faqs.map((f, n) => {
            const on = a === n
            return (
              <Item as="li" key={f.q} className={`faq2__item${on ? ' is-on' : ''}`}>
                <button type="button" className="faq2__q" onClick={() => setA(on ? -1 : n)} aria-expanded={on}>
                  <span className="faq2__num">{String(n + 1).padStart(2, '0')}</span>
                  <span className="faq2__text">{f.q}</span>
                  <span className="faq2__icon" aria-hidden="true">{on ? <Minus size={18} /> : <Plus size={18} />}</span>
                </button>
                <div className="faq2__a">
                  <div><p>{f.a}</p></div>
                </div>
              </Item>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Products />
      <Machines />
      <MadeInIndia />
      <Motto />
      <Testimonials items={homeTestimonials} />
      <Clients />
      <Faq />
      {/* "Get In Touch" hidden on Home for now; restore by uncommenting this and the ContactSection import.
      <section className="section section--paper">
        <div className="container">
          <ContactSection />
        </div>
      </section>
      */}
    </>
  )
}
