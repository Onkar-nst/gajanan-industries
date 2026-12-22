import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { ScrollParallax } from '../ui/ScrollParallax'
import { SplitText } from '../ui/SplitText'
import styles from './SplitFeature.module.css'

/** Copy on one side, a tall parallax photo on the other with a smaller photo floating over its edge. */
export default function SplitFeature({ id, label, heading, body, children, large, small, imagesLeft }) {
  return (
    <section id={id} className={`${styles.section} ${imagesLeft ? styles.imagesLeft : ''}`}>
      <div className={styles.copy}>
        <Reveal as="p" className={`h5 ${styles.label}`}>{label}</Reveal>
        <SplitText as="h2" text={heading} className={`t-section ${styles.heading}`} />
        <Reveal><p className={`t-lead ${styles.body}`}>{body}</p></Reveal>
        {children}
      </div>
      <div className={styles.visual}>
        <ParallaxImage src={large.src} alt={large.alt} className={styles.large} speed={10} scaleIn sizes="(max-width: 999px) 90vw, 45vw" />
        <ScrollParallax className={styles.small} distance={220}>
          <ParallaxImage src={small.src} alt={small.alt} className={styles.smallImg} speed={10} sizes="(max-width: 999px) 40vw, 20vw" />
        </ScrollParallax>
      </div>
    </section>
  )
}
