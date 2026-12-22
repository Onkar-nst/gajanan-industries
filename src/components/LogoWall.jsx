import { clientLogos } from '../data/content'
import styles from './LogoWall.module.css'

/** Two rows of client logo tiles drifting in opposite directions; grey until hovered. */
export default function LogoWall() {
  return [clientLogos.slice(0, 12), clientLogos.slice(12)].map((row, r) => (
    <div key={r} className={styles.row}>
      <div className={`${styles.track} ${r ? styles.reverse : ''}`}>
        {[...row, ...row].map((src, n) => (
          <div key={n} className={styles.tile} aria-hidden={n >= row.length}>
            <img src={src} alt={n < row.length ? 'Client logo' : ''} width="250" height="250" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  ))
}
