import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { company, subjects } from '../data/content'
import { ease as curves } from '../lib/motion'
import buttons from '../ui/Buttons.module.css'

const ease = curves.outQuart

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
    <form className={className} onSubmit={handleSubmit} noValidate>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="ok"
            className="form__success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <h3 className="h3">Thank you, {v.name.split(' ')[0]}.</h3>
            <p className="t-lead">
              Your email app should now be open with your message ready to send to {company.email}.
              If it didn&rsquo;t open, write to us directly or call {company.phone}.
            </p>
            <button type="button" className={buttons.underline} onClick={() => { setV(empty); setSent(false) }}>
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.div key="form" className="form" exit={{ opacity: 0, y: -10 }}>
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
              <button type="submit" className={buttons.pill}>
                <span>Send Message</span>
                <span className={buttons.pillIcon} aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" width="12" height="12"><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
