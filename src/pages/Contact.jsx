import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Phone, Mail, MapPin, Clock, Navigation } from 'lucide-react'
import { company } from '../data/content'
import SectionHead from '../components/SectionHead'
import { ContactForm } from '../components/ContactSection'
import Icon from '../components/Icon'
import { Reveal, Stagger, Item, SplitText, Eyebrow, ease } from '../components/Motion'

function ContactHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const bodyO = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const quick = [
    { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
    { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: 'Visit us', value: 'Vasai East, Maharashtra', href: '#visit' },
  ]

  return (
    <section className="c-hero" ref={ref}>
      <motion.div className="c-hero__bg" style={{ y: bgY }}>
        <motion.img
          src="/assets/machines/machine-1.webp"
          alt=""
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        />
      </motion.div>
      <div className="c-hero__shade" />

      <motion.div className="container c-hero__inner" style={{ opacity: bodyO }}>
        <motion.div
          className="crumbs crumbs--light"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
        >
          <Link to="/">Home</Link> <span>/</span> <b>Contact</b>
        </motion.div>
        <SplitText
          as="h1"
          className="h-display c-hero__title"
          inView={false}
          delay={0.35}
          lines={["Let's build your", ['next component.', 'accent']]}
        />
        <motion.div
          className="c-quick"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.8 } } }}
        >
          {quick.map(({ icon: I, label, value, href }) => (
            <motion.a
              key={label}
              href={href}
              className="c-quick__item"
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            >
              <span className="c-quick__icon"><I size={20} strokeWidth={1.7} /></span>
              <span className="c-quick__text">
                <small>{label}</small>
                <strong>{value}</strong>
              </span>
              <ArrowUpRight className="c-quick__arrow" size={18} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

function Steps() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'center 0.5'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])
  const steps = [
    { title: 'Share your requirement', text: 'Send your drawing, material, quantity and delivery timeline through the form or by email.' },
    { title: 'Review and quotation', text: 'Our engineering team checks manufacturability and sends a detailed quote within 24 hours.' },
    { title: 'Production and delivery', text: 'Once approved, your parts are machined, inspected and delivered on schedule.' },
  ]
  return (
    <div className="c-steps" ref={ref}>
      <div className="c-steps__rail"><motion.i style={{ scaleX: line }} /></div>
      <Stagger className="c-steps__grid" gap={0.15}>
        {steps.map((s, n) => (
          <Item key={s.title} className="c-step">
            <span className="c-step__num">{n + 1}</span>
            <h3 className="h3">{s.title}</h3>
            <p>{s.text}</p>
          </Item>
        ))}
      </Stagger>
    </div>
  )
}

const departments = [
  { icon: 'FileText', title: 'Sales and Quotations', text: 'Send drawings and specifications for a quote. We reply within 24 hours.', email: company.salesEmail },
  { icon: 'Headset', title: 'Technical Support', text: 'Help with design optimisation, material selection and process recommendations.', phone: true },
  { icon: 'Briefcase', title: 'Careers', text: 'Interested in joining our team? Send us your resume and the role you are looking for.', email: company.hrEmail },
]

export default function Contact() {
  const details = [
    { icon: MapPin, title: 'Office Address', body: <>{company.legal}<br />{company.address}<br />{company.country}</> },
    { icon: Phone, title: 'Phone', body: <a href={company.phoneHref}>{company.phone}</a> },
    {
      icon: Mail,
      title: 'Email',
      body: (
        <>
          <a href={`mailto:${company.email}`}>{company.email}</a><br />
          <a href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a>
        </>
      ),
    },
    { icon: Clock, title: 'Business Hours', body: company.hours.map((h) => <span key={h}>{h}<br /></span>) },
  ]

  return (
    <>
      <ContactHero />

      {/* Enquiry form + details */}
      <section className="section section--paper">
        <div className="container c-main">
          <Reveal y={50}>
            <ContactForm
              className="c-form"
              title="Tell us about your requirement"
              intro="Share your drawing, material and quantity. Our team will get back to you within 24 hours."
            />
          </Reveal>

          <Reveal className="c-panel" delay={0.12} y={50}>
            <Eyebrow>Contact Details</Eyebrow>
            <h2 className="c-panel__title">Gajanan Precision Industries</h2>
            <Stagger className="c-panel__list" gap={0.08}>
              {details.map(({ icon: I, title, body }) => (
                <Item key={title} className="c-panel__row">
                  <span className="c-panel__icon"><I size={18} strokeWidth={1.7} /></span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </Item>
              ))}
            </Stagger>
            <a className="btn btn--light c-panel__btn" href={company.mapLink} target="_blank" rel="noreferrer">
              <Navigation size={16} /> Get Directions
            </a>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="What Happens Next" title={['From enquiry', ['to delivery.', 'accent']]} />
          <Steps />
        </div>
      </section>

      {/* Departments */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Reach The Right Team" title={['Talk to the', ['right people.', 'accent']]} />
          <Stagger className="c-dept" gap={0.1}>
            {departments.map((c) => (
              <Item key={c.title} className="c-dept__item">
                <span className="commit__icon"><Icon name={c.icon} size={26} strokeWidth={1.5} /></span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
                {c.email ? (
                  <a className="link-arrow" href={`mailto:${c.email}`}>{c.email} <ArrowUpRight size={15} /></a>
                ) : (
                  <a className="link-arrow" href={company.phoneHref}>Call {company.phone} <ArrowUpRight size={15} /></a>
                )}
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Map */}
      <section className="c-map" id="visit">
        <Reveal className="c-map__frame" y={0}>
          <iframe
            src={company.mapEmbed}
            title="Gajanan Precision Industries location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
        <div className="container c-map__overlay">
          <Reveal className="c-map__card" delay={0.15} x={30} y={0}>
            <Eyebrow>Visit Our Facility</Eyebrow>
            <strong>{company.legal}</strong>
            <p>{company.address}, {company.country}</p>
            <a className="btn" href={company.mapLink} target="_blank" rel="noreferrer">
              Open in Google Maps <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
