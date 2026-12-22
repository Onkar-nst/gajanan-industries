import { motion } from 'motion/react'
import { ease } from './Motion'

/** Two-layer curtain wipe between routes. `instant` skips the entry wipe (first load, after the preloader). */
export default function PageTransition({ children, instant = false }) {
  return (
    <motion.div initial={instant ? false : 'initial'} animate="enter" exit="exit">
      <motion.div
        className="curtain"
        aria-hidden="true"
        variants={{
          initial: { scaleY: 1, originY: 0 },
          enter: { scaleY: 0, originY: 0, transition: { duration: 0.75, ease, delay: 0.12 } },
          exit: { scaleY: 1, originY: 1, transition: { duration: 0.55, ease } },
        }}
      />
      <motion.div
        className="curtain curtain--2"
        aria-hidden="true"
        variants={{
          initial: { scaleY: 1, originY: 0 },
          enter: { scaleY: 0, originY: 0, transition: { duration: 0.75, ease } },
          exit: { scaleY: 1, originY: 1, transition: { duration: 0.55, ease, delay: 0.08 } },
        }}
      />
      <motion.main
        variants={{
          initial: { opacity: 0, y: 30 },
          enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.3 } },
          exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease } },
        }}
      >
        {children}
      </motion.main>
    </motion.div>
  )
}
