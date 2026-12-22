import { lazy, Suspense } from 'react'
import { company } from '../data/content'
import { PillButton, UnderlineLink } from '../ui/Buttons'
import { Reveal } from '../ui/Reveal'
import { ScrollingText } from '../ui/ScrollingText'
import { SplitText } from '../ui/SplitText'
import styles from './ClosingBanner.module.css'

const GearModel = lazy(() => import('./GearModel'))

/**
 * Finale, in layers: sky, the second scrolling line, the 3D gear set covering it,
 * then the first scrolling line in front. `compact` is the slim version for inner pages.
 */
export default function ClosingBanner({ compact = false }) {
  const phrase = compact ? 'gajanan precision' : 'gajanan precision industries'
  return (
    <section className={`${styles.section} ${compact ? styles.compact : ''}`} data-header="light">
      {!compact && (
        <>
          <div className={`${styles.row} ${styles.rowBack}`} aria-hidden="true">
            <ScrollingText text={phrase} repeat={3} direction="rtl" speed={80} color="#fff" scrollDrift={-300} className={styles.text} />
          </div>
          <div className={styles.model}>
            <Suspense fallback={null}><GearModel /></Suspense>
          </div>
        </>
      )}
      <div className={`${styles.row} ${styles.rowFront}`} aria-hidden="true">
        <ScrollingText text={phrase} repeat={3} speed={80} color="#fff" outline={compact} scrollDrift={300} className={styles.text} />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.cta}>
        <SplitText as="h2" text="Let’s engineer your next part." className={styles.heading} />
        <Reveal className={styles.actions} delay={0.3}>
          <PillButton href="/contact">Contact Us</PillButton>
          <UnderlineLink href={company.phoneHref}>Call {company.phone}</UnderlineLink>
        </Reveal>
      </div>
    </section>
  )
}
