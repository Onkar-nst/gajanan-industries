import { Badge } from '../ui/Buttons'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './PageIntro.module.css'

/** Opening of every inner page: label, large title, tags, then a wide parallax photo (or any `children`). */
export default function PageIntro({ label, title, tags = [], image, actions, children }) {
  return (
    <section>
      <div className={styles.intro}>
        <Reveal as="p" immediate className="h5 eyebrow">{label}</Reveal>
        <SplitText as="h1" text={title} immediate delay={0.1} className={styles.title} />
        {tags.length > 0 && (
          <Reveal immediate delay={0.4} className="badges">
            {tags.map((t) => <Badge key={t}>{t}</Badge>)}
          </Reveal>
        )}
        {actions && <Reveal immediate delay={0.4} className={styles.actions}>{actions}</Reveal>}
      </div>
      {image && (
        <figure className={styles.figure}>
          <ParallaxImage src={image.src} alt={image.alt} className={styles.photo} speed={12} scaleIn priority objectPosition={image.position} />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      )}
      {children}
    </section>
  )
}
