import { lazy, Suspense } from 'react'
import { company } from '../data/content'
import { ContactForm } from '../components/ContactForm'
import PageIntro from '../components/PageIntro'
import { Badge, PillButton, UnderlineLink } from '../ui/Buttons'
import Head from '../ui/Head'
import NumberedList from '../ui/NumberedList'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './inner.module.css'

const GearModel = lazy(() => import('../components/GearModel'))

const rows = [
  { label: 'Office address', value: `${company.address}, ${company.country}`, href: company.mapLink },
  { label: 'Phone', value: company.phone, href: company.phoneHref },
  { label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { label: 'Sales and quotations', value: company.salesEmail, href: `mailto:${company.salesEmail}` },
  { label: 'Business hours', value: `${company.hours[0]}. ${company.hours[1]}.` },
]

const steps = [
  { title: 'Share your requirement', text: 'Send your drawing, material, quantity and delivery timeline through the form or by email.' },
  { title: 'Review and quotation', text: 'Our engineering team checks manufacturability and sends a detailed quote within 24 hours.' },
  { title: 'Production and delivery', text: 'Once approved, your parts are machined, inspected and delivered on schedule.' },
]

const departments = [
  { title: 'Sales and Quotations', text: 'Send drawings and specifications for a quote. We reply within 24 hours.', email: company.salesEmail },
  { title: 'Technical Support', text: 'Help with design optimisation, material selection and process recommendations.' },
  { title: 'Careers', text: 'Interested in joining our team? Send us your resume and the role you are looking for.', email: company.hrEmail },
]

export default function Contact() {
  return (
    <>
      <PageIntro
        label="Contact Us"
        title="Let’s build your next component."
        actions={(
          <>
            <PillButton href="#enquiry">Send an Enquiry</PillButton>
            <UnderlineLink href={company.mapLink}>Get Directions</UnderlineLink>
          </>
        )}
      >
        <div className={styles.gears}>
          <Suspense fallback={null}><GearModel /></Suspense>
          <p>Precision gear set. Drag to rotate</p>
        </div>
      </PageIntro>

      <section className={`section ${styles.enquiry}`} id="enquiry">
        <div>
          <Reveal as="p" className="h5 eyebrow">Contact Details</Reveal>
          <SplitText as="h2" text="Gajanan Precision Industries" className="t-section" />
          <Reveal as="dl" className={styles.details} amount={0.1}>
            {rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.href ? <a href={r.href} {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{r.value}</a> : r.value}</dd>
              </div>
            ))}
          </Reveal>
          <Reveal className="badges">
            <Badge>ISO 9001:2015 Certified</Badge>
            <Badge>{company.hours[2]}</Badge>
          </Reveal>
        </div>
        <Reveal amount={0.1}><ContactForm title="Tell us about your requirement" /></Reveal>
      </section>

      <section className="section paper">
        <Head label="What Happens Next" title="From enquiry to delivery" />
        <NumberedList items={steps} />
      </section>

      <section className="section">
        <Head label="Reach The Right Team" title="Talk to the right people" />
        <div className={styles.three}>
          {departments.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.08} className={styles.cell}>
              <h3 className="h4">{d.title}</h3>
              <p>{d.text}</p>
              <UnderlineLink href={d.email ? `mailto:${d.email}` : company.phoneHref}>{d.email || `Call ${company.phone}`}</UnderlineLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.visit} id="visit">
        <iframe src={company.mapEmbed} title="Gajanan Precision Industries location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <div className={styles.visitCard}>
          <h2 className="h5 eyebrow">Visit Our Facility</h2>
          <p className="h4">{company.legal}</p>
          <p>{company.address}, {company.country}</p>
          <PillButton href={company.mapLink}>Open in Google Maps</PillButton>
        </div>
      </section>
    </>
  )
}
