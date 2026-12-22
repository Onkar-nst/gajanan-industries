import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { SplitText, ease } from './Motion'
import Dial from './Dial'

/**
 * Inner page hero in the Home hero language: light glow background, crumbs, centre mark eyebrow,
 * Sora headline, icon pills, and a stage on the right holding either a photo that opens from a
 * rounded clip or custom artwork on the dial disc.
 */
export default function PageHero({ crumb, eyebrow, title, chips = [], img, imgAlt = '', art, tag }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bodyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const ringRot = useTransform(scrollYProgress, [0, 1], [0, 110])
  const up = (d) => ({ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } } })

  return (
    <section className="phero" ref={ref}>
      <div className="hero3__glow" aria-hidden="true" />
      <div className="container phero__inner">
        <motion.div className="phero__body" style={{ y: bodyY }} initial="hidden" animate="show">
          <motion.div className="crumbs" variants={up(0.2)}>
            <Link to="/">Home</Link> <span>/</span> <b>{crumb}</b>
          </motion.div>
          <motion.span className="eyebrow" variants={up(0.3)}>
            <i className="eyebrow__line" />
            {eyebrow || crumb}
          </motion.span>
          <SplitText as="h1" className="phero__title" lines={title} inView={false} delay={0.4} />
          {chips.length > 0 && (
            <motion.ul className="phero__chips" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.9 } } }}>
              {chips.map(([I, label]) => (
                <motion.li key={label} variants={up(0)}>
                  <I size={17} strokeWidth={1.7} />
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </motion.div>

        <motion.div
          className={`phero__stage${art ? ' phero__stage--art' : ''}`}
          style={{ y: stageY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.15 }}
        >
          <motion.div className="phero__ring" style={{ rotate: ringRot }}><Dial ticks={90} every={9} opacity={0.32} /></motion.div>
          {art ? (
            <>
              <div className="hero3__disc" aria-hidden="true" />
              {art}
            </>
          ) : (
            <motion.div
              className="phero__clip"
              initial={{ clipPath: 'inset(18% 26% 18% 26% round 400px)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
              transition={{ duration: 1.5, ease, delay: 0.3 }}
            >
              <motion.img
                src={img}
                alt={imgAlt}
                initial={{ scale: 1.35 }}
                animate={{ scale: 1.04 }}
                transition={{ duration: 1.8, ease, delay: 0.3 }}
              />
            </motion.div>
          )}
          {tag && (
            <motion.span
              className="hero3__tag phero__tag"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6, duration: 0.8, ease }}
            >
              {tag}
            </motion.span>
          )}
        </motion.div>
      </div>
    </section>
  )
}
