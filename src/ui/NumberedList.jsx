import { AnimatedLine } from './AnimatedLine'
import { HighlightedText } from './HighlightedText'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'
import styles from './NumberedList.module.css'

/** Ruled list: highlighted title and text on the left, large number on the right. */
export default function NumberedList({ items }) {
  return (
    <ol>
      {items.map((v, i) => (
        <li key={v.title}>
          <AnimatedLine space={30} />
          <div className={styles.row}>
            <Reveal className={styles.copy}>
              <HighlightedText mark={v.title} />
              <p className="t-lead">{v.text}</p>
            </Reveal>
            <SplitText text={String(i + 1).padStart(2, '0')} effect="letter" className={styles.number} />
          </div>
        </li>
      ))}
    </ol>
  )
}
