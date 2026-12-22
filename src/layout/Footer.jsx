import { Link } from 'react-router-dom'
import { company, nav } from '../data/content'
import Social from '../components/Social'
import { PillButton } from '../ui/Buttons'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './Footer.module.css'

/** Dark footer: a closing call to action, then brand, contact details and links, then the legal line. */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.cta}>
        <div>
          <Reveal as="p" className={styles.kicker}>Start a project</Reveal>
          <SplitText as="h2" text="Let’s engineer your next part." className={styles.heading} />
        </div>
        <Reveal delay={0.2} className={styles.actions}>
          <PillButton href="/contact">Request a Quote</PillButton>
          <a href={company.phoneHref} className={styles.ghost}>Call {company.phone}</a>
        </Reveal>
      </div>

      <div className={styles.cols}>
        <div className={styles.brand}>
          <img src="/assets/misc/logo-white.png" alt={`${company.name} logo`} width="100" height="48" />
          <p className={styles.name}>{company.legal}</p>
          <p className={styles.motto}>{company.motto}</p>
        </div>

        <div>
          <h3>Visit</h3>
          <address>
            <p>{company.address}</p>
            <a href={company.mapLink} target="_blank" rel="noreferrer" className={styles.link}>Get directions</a>
          </address>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className={styles.list}>
            <li><a href={company.phoneHref} className={styles.link}>{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`} className={styles.link}>{company.email}</a></li>
            <li className={styles.hours}>{company.hours[0]}</li>
          </ul>
        </div>

        <div>
          <h3>Explore</h3>
          <ul className={`${styles.list} ${styles.pages}`}>
            {nav.map((l) => <li key={l.to}><Link to={l.to} className={styles.link}>{l.label}</Link></li>)}
          </ul>
          <Social />
        </div>
      </div>

      <div className={styles.bar}>
        <p>© {new Date().getFullYear()} {company.legal} All rights reserved.</p>
        <p>ISO 9001:2015 certified · Vasai East, Maharashtra, India</p>
      </div>
    </footer>
  )
}
