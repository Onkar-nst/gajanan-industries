import { useEffect } from 'react'
import { motion } from 'motion/react'
import { ease as curves } from '../lib/motion'
import { useScrollLock } from './SmoothScroll'

const ease = curves.outQuart

const MIN_MS = 1700
const MAX_MS = 4000

/** Full screen logo intro, shown once on first load. Calls onDone when the page is ready. */
export default function Preloader({ onDone }) {
  useScrollLock(true)

  useEffect(() => {
    let done = false
    const finish = () => { if (!done) { done = true; onDone() } }
    const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })))
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
    const min = new Promise((r) => setTimeout(r, MIN_MS))
    Promise.all([loaded, fonts, min]).then(finish)
    const cap = setTimeout(finish, MAX_MS)
    return () => clearTimeout(cap)
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      aria-label="Loading"
      role="status"
    >
      <motion.div
        className="preloader__inner"
        exit={{ opacity: 0, y: -40, transition: { duration: 0.5, ease } }}
      >
        <motion.img
          src="/assets/misc/logo-color.png"
          alt="Gajanan Precision Industries"
          width="180"
          height="87"
          initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
          animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
          transition={{ duration: 1, ease, delay: 0.1 }}
        />
        <motion.p
          className="preloader__name"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.55 }}
        >
          Gajanan Precision Industries
        </motion.p>
        <div className="preloader__bar">
          <motion.i
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: MIN_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
