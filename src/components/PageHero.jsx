import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { SplitText, RevealImage, ease } from './Motion'

export default function PageHero({ crumb, title, sub, foot = [], img, imgAlt = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const o = useTransform(scrollYProgress, [0, 0.9], [1, 0.2])
  return (
    <section className="page-hero" ref={ref}>
      <div className={`container page-hero__grid${img ? '' : ' page-hero__grid--solo'}`}>
        <motion.div className="page-hero__inner" style={{ y, opacity: o }}>
          <motion.div
            className="crumbs"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
          >
            <Link to="/">Home</Link> <span>/</span> <b>{crumb}</b>
          </motion.div>
          <SplitText as="h1" className="h1" lines={title} inView={false} delay={0.4} />
          <motion.p
            className="page-hero__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
          >
            {sub}
          </motion.p>
          {foot.length > 0 && (
            <motion.div
              className="page-hero__foot"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.85 } } }}
            >
              {foot.map((f) => (
                <motion.span
                  key={f}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                >
                  {f}
                </motion.span>
              ))}
            </motion.div>
          )}
        </motion.div>
        {img && <RevealImage src={img} alt={imgAlt} className="page-hero__media" delay={0.35} eager />}
      </div>
    </section>
  )
}
