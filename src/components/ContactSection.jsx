import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MapPin, Phone, Mail, Clock, Send, CircleCheck, ArrowUpRight, ShieldCheck, Factory } from 'lucide-react'
import { company, subjects } from '../data/content'
import { Reveal, Stagger, Item, SplitText, Eyebrow, ease } from './Motion'

const empty = { name: '', company: '', email: '', phone: '', subject: '', message: '', updates: false }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.'
  if (!v.subject) e.subject = 'Please select a subject.'
  if (v.message.trim().length < 5) e.message = 'Please tell us a little about your requirement.'
  return e
}

/**
 * Enquiry form. It opens the visitor's email app with the enquiry pre-filled, addressed to the
 * company inbox. To receive submissions directly, point handleSubmit at a form backend.
 */
export function ContactForm({ title = 'Send Us a Message', intro, className = '' }) {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setV((p) => ({ ...p, [k]: val }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const body = [
      `Name: ${v.name}`,
      v.company ? `Company: ${v.company}` : null,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      '',
      v.message,
      v.updates ? '\nI would like to receive updates and newsletters.' : null,
    ].filter((l) => l !== null).join('\n')
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`[Website] ${v.subject}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = (k, label, props = {}, Tag = 'input') => (
    <div className={`field${errors[k] ? ' invalid' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <Tag id={`f-${k}`} name={k} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <span className="field__err">{errors[k]}</span>}
    </div>
  )

  return (
    <form className={`form ${className}`} onSubmit={handleSubmit} noValidate>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="ok"
            className="form__success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="card__icon"><CircleCheck size={26} /></span>
            <h3 className="h3">Thank you, {v.name.split(' ')[0]}.</h3>
            <p className="lead">
              Your email app should now be open with your message ready to send to {company.email}.
              If it didn&rsquo;t open, write to us directly or call {company.phone}.
            </p>
            <button type="button" className="link-arrow" onClick={() => { setV(empty); setSent(false) }}>
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.div key="form" style={{ display: 'grid', gap: 22 }} exit={{ opacity: 0, y: -10 }}>
            <div className="form__head">
              <h3 className="h3">{title}</h3>
              {intro && <p>{intro}</p>}
            </div>
            <div className="form__row">
              {field('name', 'Full Name *', { autoComplete: 'name', required: true })}
              {field('company', 'Company Name', { autoComplete: 'organization' })}
            </div>
            <div className="form__row">
              {field('email', 'Email Address *', { type: 'email', autoComplete: 'email', required: true })}
              {field('phone', 'Phone Number *', { type: 'tel', autoComplete: 'tel', required: true })}
            </div>
            <div className={`field${errors.subject ? ' invalid' : ''}`}>
              <label htmlFor="f-subject">Subject *</label>
              <select id="f-subject" value={v.subject} onChange={set('subject')} required aria-invalid={!!errors.subject}>
                <option value="">Select a subject</option>
                {subjects.map((s) => <option key={s}>{s}</option>)}
              </select>
              {errors.subject && <span className="field__err">{errors.subject}</span>}
            </div>
            {field('message', 'Message *', { rows: 5, required: true }, 'textarea')}
            <label className="check">
              <input type="checkbox" checked={v.updates} onChange={set('updates')} />
              I would like to receive updates and newsletters from Gajanan Precision Industries
            </label>
            <div className="form__foot">
              <span className="form__note">* Required fields. We typically respond within 24 hours.</span>
              <button type="submit" className="btn">Send Message <Send size={16} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}

/** Home page contact block: one card, navy contact panel on the left and the form on the right. */
export default function ContactSection({ headingAs = 'h2' }) {
  const rows = [
    { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
    { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: 'Visit the plant', value: company.address, href: company.mapLink, ext: true },
    { icon: Clock, label: 'Working hours', value: `${company.hours[0]}. ${company.hours[1]}.` },
  ]

  return (
    <Reveal className="touch" y={60}>
      <div className="touch__info">
        <span className="touch__ring" aria-hidden="true" />
        <span className="touch__ring touch__ring--2" aria-hidden="true" />
        <Eyebrow>Get In Touch</Eyebrow>
        <SplitText as={headingAs} className="h2" lines={["Let's talk", ['precision.', 'accent']]} />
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
      <div className="touch__form">
        <ContactForm />
      </div>
    </Reveal>
  )
}
