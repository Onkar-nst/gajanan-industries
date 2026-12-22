import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform, useInView, useSpring, useMotionValue, useMotionTemplate } from 'motion/react'
import {
  ArrowUpRight, ArrowRight, Phone, ShieldCheck, Cog, Boxes, MapPin, Navigation, Move, Settings2,
} from 'lucide-react'
import {
  company, welcome, commitments, coreServices, homeTestimonials, clientLogos, productCategories, industries, faqs,
} from '../data/content'
import { indiaMap } from '../data/indiaMap'
import { Reveal, SplitText, Stagger, Item, Counter, Eyebrow, spotlight, ease } from '../components/Motion'
import SectionHead from '../components/SectionHead'
import ContactSection from '../components/ContactSection'
import Icon from '../components/Icon'

const GearModel = lazy(() => import('../components/GearModel'))

/** Precision dial: a ring of tick marks, used as a recurring motif. */
function Dial({ ticks = 120, r = 48, len = [1.4, 3.2], every = 10, opacity = 0.16 }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r={r + 0.6} fill="none" stroke="currentColor" strokeOpacity={opacity * 0.7} strokeWidth="0.15" />
      {Array.from({ length: ticks }).map((_, n) => (
        <line
          key={n}
          x1="50" y1={50 - r} x2="50" y2={50 - r + (n % every === 0 ? len[1] : len[0])}
          stroke="currentColor" strokeWidth={n % every === 0 ? 0.3 : 0.15} strokeOpacity={n % every === 0 ? opacity * 2 : opacity}
          transform={`rotate(${(360 / ticks) * n} 50 50)`}
        />
      ))}
    </svg>
  )
}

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
          <div className="hero3__disc" aria-hidden="true" />
          <motion.div className="hero3__dial" style={{ rotate: dialRot }}><Dial opacity={0.28} /></motion.div>
          <Suspense fallback={null}><GearModel /></Suspense>
          <motion.span className="hero3__tag hero3__tag--a" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2, duration: 0.8, ease }}>
            <Settings2 size={15} /> CNC machined in Vasai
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

function About() {
  const media = useRef(null)
  const { scrollYProgress: open } = useScroll({ target: media, offset: ['start end', 'center 0.6'] })
  const { scrollYProgress: pass } = useScroll({ target: media, offset: ['start end', 'end start'] })
  const o = useSpring(open, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const clip = useTransform(o, [0, 1], ['inset(16% 24% 16% 24% round 400px)', 'inset(0% 0% 0% 0% round 28px)'])
  const imgScale = useTransform(o, [0, 1], [1.45, 1.04])
  const imgY = useTransform(pass, [0, 1], ['-5%', '5%'])
  const chipY = useTransform(pass, [0, 1], [70, -50])
  const ringRot = useTransform(pass, [0, 1], [-90, 90])

  return (
    <section className="section section--white about3">
      <div className="container about3__grid">
        <div className="about3__media" ref={media}>
          <motion.div className="about3__ring" style={{ rotate: ringRot }}><Dial ticks={90} every={9} opacity={0.35} /></motion.div>
          <motion.div className="about3__clip" style={{ clipPath: clip }}>
            <motion.img
              src="/assets/machines/machine-1.webp"
              alt="Pinnacle PK 650S vertical machining center at the Gajanan Precision plant"
              loading="lazy"
              style={{ scale: imgScale, y: imgY }}
            />
          </motion.div>
          <motion.div className="about3__chip" style={{ y: chipY }}>
            <small>Established</small>
            <strong>1998</strong>
            <span>Vasai East, Maharashtra</span>
          </motion.div>
        </div>

        <div className="about3__body">
          <Eyebrow>About Gajanan</Eyebrow>
          <SplitText className="h2" lines={['Welcome to', ['Gajanan Precision', 'accent'], 'Industries']} />
          <Reveal className="prose" delay={0.1}>
            {welcome.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </Reveal>
          <Stagger className="stats kpis" gap={0.1}>
            {[
              [<Counter value={50000} suffix="+" />, 'Sq. Ft. facility'],
              [<Counter value={100} suffix="+" />, 'Machines'],
              [<Counter value={200} suffix="+" />, 'Skilled workers'],
              [<Counter display="24/7" />, 'Operations'],
            ].map(([num, label]) => (
              <Item key={label} className="kpi">
                {num}
                <span className="kpi__label">{label}</span>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------- products: horizontal rail */

const productPicks = {
  'engine-components': '2',
  forks: '3',
  levers: '2',
  shafts: '1',
  'transmission-components': '1',
}

function useWide(q = '(min-width: 901px)') {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [q])
  return wide
}

function Products() {
  const wide = useWide()
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  useLayoutEffect(() => {
    if (!wide) { setDist(0); return }
    const measure = () => {
      const t = track.current
      if (!t) return
      setDist(Math.max(0, t.scrollWidth - t.parentElement.clientWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [wide])

  const cards = (
    <>
      {productCategories.map((c) => (
        <Link key={c.slug} to="/contact" className="rail__card" aria-label={`Enquire about ${c.name}`}>
          <span className="rail__disc">
            <img src={`/assets/products/${c.slug}/${productPicks[c.slug]}.webp`} alt={c.name} loading="lazy" draggable={false} />
          </span>
          <span className="rail__meta">
            <span>
              <strong>{c.name}</strong>
              <small>{c.items.length} designs in production</small>
            </span>
            <span className="rail__go"><ArrowUpRight size={18} /></span>
          </span>
        </Link>
      ))}
      <Link to="/contact" className="rail__card rail__card--cta">
        <Settings2 size={34} strokeWidth={1.4} />
        <strong>Have a custom part?</strong>
        <p>Share your drawing, material and quantity, and we will quote it.</p>
        <span className="link-arrow">Send a drawing <ArrowRight size={15} /></span>
      </Link>
    </>
  )

  return (
    <section ref={ref} className="rail" style={wide ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="rail__sticky">
        <div className="container rail__head">
          <SectionHead eyebrow="Our Products" title={['Components machined', ['to your drawing.', 'accent']]} />
          {wide && (
            <div className="rail__progress" aria-hidden="true"><motion.i style={{ scaleX: bar }} /></div>
          )}
        </div>
        <div className="rail__viewport">
          <motion.div ref={track} className="rail__track" style={wide ? { x } : undefined}>
            {cards}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------- machines: 3D tilt cards */

const machineKinds = ['Vertical Machining Center', 'CNC Machining Center', 'Vertical Machining Center']
const specIcons = ['Crosshair', 'Gauge', 'Layers']

function MachineCard({ m, n }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(30)
  const srx = useSpring(rx, { stiffness: 160, damping: 18 })
  const sry = useSpring(ry, { stiffness: 160, damping: 18 })
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.32), rgba(255, 255, 255, 0) 55%)`
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 14)
    rx.set(-(py - 0.5) * 12)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const leave = () => { rx.set(0); ry.set(0); gx.set(50); gy.set(30) }
  return (
    <Item className="mcard-wrap">
      <motion.article className="mcard" style={{ rotateX: srx, rotateY: sry }} onMouseMove={move} onMouseLeave={leave}>
        <img src={m.img} alt={m.title} loading="lazy" />
        <div className="mcard__shade" />
        <motion.div className="mcard__glare" style={{ background: glare }} />
        <span className="mcard__kind">{machineKinds[n]}</span>
        <div className="mcard__body">
          <h3>{m.title}</h3>
          <div className="mcard__more">
            <div>
              <ul className="mcard__specs">
                {m.points.map((p, k) => (
                  <li key={p}><Icon name={specIcons[k % specIcons.length]} size={16} strokeWidth={1.8} />{p}</li>
                ))}
              </ul>
              <Link to="/contact" className="mcard__link">Enquire <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </div>
      </motion.article>
    </Item>
  )
}

function Machines() {
  return (
    <section className="section section--paper machines">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Core Services" title={['Machines that', ['make the difference.', 'accent']]} />
          <Reveal delay={0.15}>
            <Link to="/contact" className="btn btn--ghost">Enquire about machining <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
        <Stagger className="mcards" gap={0.14}>
          {coreServices.map((m, n) => <MachineCard key={m.title} m={m} n={n} />)}
        </Stagger>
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
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const { scrollYProgress: read } = useScroll({ target: ref, offset: ['start 0.8', 'start 0.05'] })
  const rot = useTransform(pass, [0, 1], [-50, 50])
  const rotRev = useTransform(pass, [0, 1], [40, -40])
  const bgY = useTransform(pass, [0, 1], ['-10%', '10%'])
  const x1 = useTransform(read, [0, 1], ['-6%', '0%'])
  const x2 = useTransform(read, [0, 1], ['6%', '0%'])

  const lines = [['Precision', 'in', 'Every', 'Detail,'], ['Excellence', 'in', 'Every', 'Product.']]
  const keys = ['Detail,', 'Product.']
  const total = lines.flat().length
  let n = 0

  return (
    <section className="motto" ref={ref}>
      <motion.div className="motto__bg" style={{ y: bgY }}>
        <img src="/assets/machines/machine-3.webp" alt="" loading="lazy" />
      </motion.div>
      <div className="motto__shade" />
      <div className="motto__dialwrap">
        <motion.div className="motto__dial" style={{ rotate: rot }}><Dial /></motion.div>
        <motion.div className="motto__dial" style={{ rotate: rotRev, scale: 0.72 }}><Dial ticks={72} every={6} opacity={0.12} /></motion.div>
      </div>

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
          <Stagger className="values" gap={0.1}>
            {commitments.map((c) => (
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

function Testimonials() {
  const [i, setI] = useState(0)
  const t = homeTestimonials[i]
  useEffect(() => {
    const id = setTimeout(() => setI((n) => (n + 1) % homeTestimonials.length), 7000)
    return () => clearTimeout(id)
  }, [i])
  const initials = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <section className="section section--white tm3">
      <div className="container tm3__inner">
        <Eyebrow>Customer Testimonials</Eyebrow>
        <div className="tm3__stage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              className="tm3__quote"
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
              transition={{ duration: 0.6, ease }}
            >
              &ldquo;{t.quote}&rdquo;
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="tm3__people" role="tablist" aria-label="Testimonials">
          {homeTestimonials.map((p, n) => (
            <button key={p.name} role="tab" aria-selected={n === i} className={`tm3__person${n === i ? ' active' : ''}`} onClick={() => setI(n)}>
              <span className="avatar">{initials(p.name)}</span>
              <span className="tm3__who"><strong>{p.name}</strong><small>{p.role}</small></span>
              {n === i && (
                <motion.i key={i} className="tm3__timer" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 7, ease: 'linear' }} />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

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
    <section className="section section--white">
      <div className="container">
        <SectionHead eyebrow="FAQ" title={['Questions buyers', ['ask us.', 'accent']]} />
        <div className="qa">
          <Stagger className="qa__list" gap={0.06} as="ul">
            {faqs.map((f, n) => (
              <Item as="li" key={f.q}>
                <button className={`qa__q${a === n ? ' active' : ''}`} onClick={() => setA(n)} onMouseEnter={() => setA(n)} aria-pressed={a === n}>
                  {a === n && <motion.span layoutId="qa-bg" className="qa__bg" transition={{ duration: 0.5, ease }} />}
                  <span>{f.q}</span>
                  <ArrowRight size={18} />
                </button>
              </Item>
            ))}
          </Stagger>
          <Reveal className="qa__panel" delay={0.15}>
            <div className="qa__dial" aria-hidden="true"><Dial ticks={60} every={5} opacity={0.3} /></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={a}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <h3>{faqs[a].q}</h3>
                <p>{faqs[a].a}</p>
              </motion.div>
            </AnimatePresence>
            <Link to="/contact" className="btn btn--light">Request a Quote <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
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
      <Motto />
      <MadeInIndia />
      <Testimonials />
      <Clients />
      <Faq />
      <section className="section section--paper">
        <div className="container">
          <ContactSection />
        </div>
      </section>
    </>
  )
}
