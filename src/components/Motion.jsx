import { useEffect, useRef } from 'react'
import { motion, useInView, animate, useReducedMotion, useScroll, useTransform } from 'motion/react'

export const ease = [0.22, 1, 0.36, 1]

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, x = 0, as = 'div', className, amount = 0.2, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Container whose direct <Item> children animate in sequence. */
export function Stagger({ children, className, gap = 0.08, delay = 0, as = 'div', amount = 0.15 }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </M>
  )
}

export const itemVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } },
}

/** Small uppercase label whose leading rule draws in when scrolled into view. */
export function Eyebrow({ children, className = '', style }) {
  return (
    <motion.span
      className={`eyebrow ${className}`}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.8 }}
    >
      <motion.i
        className="eyebrow__line"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, ease } } }}
      />
      <motion.span
        variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease, delay: 0.15 } } }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

/** Moves its child vertically as the page scrolls past, for a depth effect. */
export function Parallax({ children, amount = 8, className = 'parallax' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, position: 'absolute', inset: 0 }}>{children}</motion.div>
    </div>
  )
}

export function Item({ children, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M className={className} variants={itemVariants} {...rest}>
      {children}
    </M>
  )
}

/** Masked word-by-word headline reveal. Pass lines as an array; wrap words in {accent} via [text, 'accent']. */
export function SplitText({ lines, as = 'h2', className, delay = 0, inView = true }) {
  const Tag = motion[as]
  let i = 0
  return (
    <Tag
      className={className}
      initial="hidden"
      {...(inView ? { whileInView: 'show', viewport: { once: true, amount: 0.3 } } : { animate: 'show' })}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {lines.map((line, li) => {
        // line: 'text' | ['text', 'cls'] | [part, part, ...] where part is 'text' or ['text', 'cls']
        const isPair = Array.isArray(line) && line.length === 2 && typeof line[0] === 'string' && typeof line[1] === 'string'
        const parts = isPair ? [line] : Array.isArray(line) ? line : [line]
        return (
          <span className="split-line" key={li}>
            {parts.map((part, pi) => {
              const [text, cls] = Array.isArray(part) ? part : [part, null]
              return text.split(' ').filter(Boolean).map((w, wi) => {
                i += 1
                return (
                  <motion.span
                    key={`${pi}-${wi}`}
                    className={`split-word${cls ? ` ${cls}` : ''}`}
                    variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease } } }}
                  >
                    {w}&nbsp;
                  </motion.span>
                )
              })
            })}
          </span>
        )
      })}
    </Tag>
  )
}

/** Count-up number that starts when visible. Counters inside the same `.stats` group start
 *  together (when the group scrolls into view) and finish together: progress is eased once,
 *  then scaled to each value, and floored so no number shows its final value before the end. */
export function Counter({ value, suffix = '', display, duration = 2 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (display || !ref.current) return
    const node = ref.current.querySelector('[data-n]')
    const fmt = (n) => n.toLocaleString('en-IN')
    if (reduce) { node.textContent = fmt(value); return }
    const target = ref.current.closest('.stats') || ref.current
    let c
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      c = animate(0, 1, {
        duration,
        ease: [0.25, 0.6, 0.4, 1],
        onUpdate: (p) => { node.textContent = fmt(p >= 1 ? value : Math.floor(p * value)) },
        onComplete: () => { node.textContent = fmt(value) },
      })
    }, { threshold: 0.6 })
    io.observe(target)
    return () => { io.disconnect(); c?.stop() }
  }, [value, display, duration, reduce])
  return (
    <span ref={ref} className="stat__value">
      {display ? display : <><span data-n>0</span>{suffix && <sup>{suffix}</sup>}</>}
    </span>
  )
}

/** Sets --mx / --my CSS vars for the spotlight hover effect. */
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** Image revealed by a wiping clip-path. The wrapper (unclipped) is what gets observed,
 *  because a fully clipped element never reports as in view. */
export function RevealImage({ src, alt, className = '', delay = 0, eager = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <div ref={ref} className={`reveal-img ${className}`}>
      <motion.div
        style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={inView ? { clipPath: 'inset(0 0 0% 0)' } : undefined}
        transition={{ duration: 1.3, ease, delay }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          style={{ y, position: 'absolute', inset: '-7% 0', height: '114%' }}
          initial={{ scale: 1.25 }}
          animate={inView ? { scale: 1 } : undefined}
          transition={{ duration: 1.8, ease, delay }}
        />
      </motion.div>
    </div>
  )
}
