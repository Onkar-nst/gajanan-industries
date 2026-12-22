import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import {
  ArrowUpRight, ArrowDown, Phone, Mail, MapPin, Clock, Navigation, Move, Cog, ShieldCheck, Factory,
  FileText, ClipboardCheck, Truck,
} from 'lucide-react'
import { company } from '../data/content'
import SectionHead from '../components/SectionHead'
import { ContactForm } from '../components/ContactSection'
import Icon from '../components/Icon'
import Dial from '../components/Dial'
import { Reveal, Stagger, Item, SplitText, Eyebrow, spotlight, ease } from '../components/Motion'

const GearModel = lazy(() => import('../components/GearModel'))

/* ------------------------------------------------------------------ hero */

function ContactHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const dialRot = useTransform(scrollYProgress, [0, 1], [0, 120])
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const bodyY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const up = (d) => ({ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } } })

  const quick = [
    { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
    { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: 'Visit us', value: 'Vasai East', href: '#visit' },
  ]

  return (
    <section className="hero3 hero3--contact" ref={ref}>
      <div className="hero3__glow" aria-hidden="true" />
      <div className="container hero3__inner">
        <motion.div className="hero3__body" style={{ y: bodyY }} initial="hidden" animate="show">
          <motion.div className="crumbs" variants={up(0.2)}>
            <Link to="/">Home</Link> <span>/</span> <b>Contact</b>
          </motion.div>
          <motion.span className="eyebrow" variants={up(0.3)}>
            <i className="eyebrow__line" />
            Contact Us
          </motion.span>
          <SplitText
            as="h1"
            className="hero3__title"
            inView={false}
            delay={0.4}
            lines={["Let's build your", ['next component.', 'accent']]}
          />
          <motion.div className="btn-row" variants={up(0.9)}>
            <a href="#enquiry" className="btn">Send an Enquiry <ArrowDown size={16} /></a>
            <a href={company.mapLink} target="_blank" rel="noreferrer" className="btn btn--ghost"><Navigation size={16} /> Get Directions</a>
          </motion.div>
          <motion.div
            className="cq"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } } }}
          >
            {quick.map(({ icon: I, label, value, href }) => (
              <motion.a key={label} href={href} className="cq__item" variants={up(0)}>
                <span className="cq__icon"><I size={18} strokeWidth={1.7} /></span>
                <span className="cq__text"><small>{label}</small><strong>{value}</strong></span>
                <ArrowUpRight className="cq__arrow" size={16} />
              </motion.a>
            ))}
          </motion.div>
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
          <Suspense fallback={null}><GearModel /></Suspense>
          <motion.span className="hero3__tag hero3__tag--a" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2, duration: 0.8, ease }}>
            <Cog size={14} /> Precision gear set
          </motion.span>
          <motion.span className="hero3__tag hero3__tag--b" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 0.8, ease }}>
            <Move size={14} /> Drag to rotate
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- enquiry + details */

function Enquiry() {
  const rows = [
    { icon: MapPin, label: 'Office address', value: `${company.address}, ${company.country}`, href: company.mapLink, ext: true },
    { icon: Phone, label: 'Phone', value: company.phone, href: company.phoneHref },
    { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: FileText, label: 'Sales and quotations', value: company.salesEmail, href: `mailto:${company.salesEmail}` },
    { icon: Clock, label: 'Business hours', value: `${company.hours[0]}. ${company.hours[1]}.` },
  ]

  return (
    <section className="section section--paper" id="enquiry">
      <div className="container">
        <Reveal className="touch touch--flip" y={60}>
          <div className="touch__form">
            <ContactForm title="Tell us about your requirement" />
          </div>
          <div className="touch__info">
            <span className="touch__ring" aria-hidden="true" />
            <span className="touch__ring touch__ring--2" aria-hidden="true" />
            <Eyebrow>Contact Details</Eyebrow>
            <SplitText className="h2 touch__name" lines={['Gajanan Precision', ['Industries.', 'accent']]} />
            <Stagger className="touch__rows" gap={0.08}>
              {rows.map(({ icon: I, label, value, href, ext }) => {
                const inner = (
                  <>
                    <span className="touch__icon"><I size={19} strokeWidth={1.7} /></span>
                    <span className="touch__text"><small>{label}</small><span>{value}</span></span>
                    {href && <ArrowUpRight className="touch__arrow" size={18} />}
                  </>
                )
                return (
                  <Item key={label}>
                    {href ? (
                      <a className="touch__row" href={href} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}>{inner}</a>
                    ) : (
                      <div className="touch__row">{inner}</div>
                    )}
                  </Item>
                )
              })}
            </Stagger>
            <div className="touch__foot">
              <span><ShieldCheck size={16} /> ISO 9001:2015 Certified</span>
              <span><Factory size={16} /> {company.hours[2]}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ steps */

const steps = [
  { icon: FileText, title: 'Share your requirement', text: 'Send your drawing, material, quantity and delivery timeline through the form or by email.' },
  { icon: ClipboardCheck, title: 'Review and quotation', text: 'Our engineering team checks manufacturability and sends a detailed quote within 24 hours.' },
  { icon: Truck, title: 'Production and delivery', text: 'Once approved, your parts are machined, inspected and delivered on schedule.' },
]

function Steps() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'center 0.45'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <section className="section section--white">
      <div className="container">
        <div className="flow" ref={ref}>
          <motion.div className="flow__dial" style={{ rotate: rot }} aria-hidden="true"><Dial ticks={90} every={9} opacity={0.2} /></motion.div>
          <div className="flow__head">
            <Eyebrow>What Happens Next</Eyebrow>
            <SplitText className="h2" lines={['From enquiry', ['to delivery.', 'accent']]} />
          </div>
          <div className="flow__track">
            <div className="flow__rail" aria-hidden="true"><motion.i style={{ '--p': line }} /></div>
            <Stagger className="flow__grid" gap={0.15}>
              {steps.map(({ icon: I, title, text }, n) => (
                <Item key={title} className="flow__step spot" onMouseMove={spotlight}>
                  <span className="flow__node"><I size={22} strokeWidth={1.6} /><b>{n + 1}</b></span>
                  <h3 className="h3">{title}</h3>
                  <p>{text}</p>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ departments */

const departments = [
  { icon: 'FileText', title: 'Sales and Quotations', text: 'Send drawings and specifications for a quote. We reply within 24 hours.', email: company.salesEmail },
  { icon: 'Headset', title: 'Technical Support', text: 'Help with design optimisation, material selection and process recommendations.', phone: true },
  { icon: 'Briefcase', title: 'Careers', text: 'Interested in joining our team? Send us your resume and the role you are looking for.', email: company.hrEmail },
]

function Departments() {
  return (
    <section className="section section--paper">
      <div className="container">
        <SectionHead eyebrow="Reach The Right Team" title={['Talk to the', ['right people.', 'accent']]} />
        <Stagger className="dept" gap={0.1}>
          {departments.map((c) => {
            const href = c.email ? `mailto:${c.email}` : company.phoneHref
            return (
              <Item key={c.title} as="a" href={href} className="dept__card spot" onMouseMove={spotlight}>
                <span className="dept__icon"><Icon name={c.icon} size={24} strokeWidth={1.6} /></span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
                <span className="dept__link">
                  <span>{c.email || `Call ${company.phone}`}</span>
                  <i><ArrowUpRight size={16} /></i>
                </span>
              </Item>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- map */

function Visit() {
  return (
    <section className="section section--paper visit" id="visit">
      <div className="container">
        <Reveal className="visit__frame" y={50}>
          <iframe
            src={company.mapEmbed}
            title="Gajanan Precision Industries location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <Reveal className="visit__card" delay={0.2} x={30} y={0}>
            <span className="visit__pin"><MapPin size={20} strokeWidth={1.7} /></span>
            <Eyebrow>Visit Our Facility</Eyebrow>
            <strong>{company.legal}</strong>
            <p>{company.address}, {company.country}</p>
            <a className="btn" href={company.mapLink} target="_blank" rel="noreferrer">
              Open in Google Maps <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </Reveal>
      </div>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <ContactHero />
      <Enquiry />
      <Steps />
      <Departments />
      <Visit />
    </>
  )
}
