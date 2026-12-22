import { SplitText } from './SplitText'
import styles from './Stats.module.css'

/** Row of large light figures. items: [{ value, label }] */
export default function Stats({ items }) {
  return (
    <dl className={styles.stats}>
      {items.map((s) => (
        <div key={s.label}>
          <SplitText as="dt" text={s.value} className="t-stat" delay={0.2} />
          <SplitText as="dd" text={s.label} effect="fade" delay={0.3} className={styles.label} />
        </div>
      ))}
    </dl>
  )
}
