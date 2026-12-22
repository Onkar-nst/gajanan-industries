import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring, useMotionValueEvent } from 'motion/react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { company, allPages } from '../data/content'
import { ease } from './Motion'
import { useScrollLock } from './SmoothScroll'

export default function Header() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 400 && y > prev + 2)
    if (y < prev - 2) setHidden(false)
  })

  useEffect(() => setOpen(false), [pathname])
  useScrollLock(open)

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className={`header${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <div className="topbar">
          <div className="container topbar__inner">
            <span className="topbar__item"><MapPin size={14} /> Vasai East, Maharashtra 401208</span>
            <a className="topbar__item" href={company.phoneHref}><Phone size={14} /> {company.phone}</a>
            <a className="topbar__item" href={`mailto:${company.email}`}><Mail size={14} /> {company.email}</a>
            <span className="topbar__item topbar__item--end"><Clock size={14} /> Monday to Saturday, 9:00 AM to 6:00 PM</span>
          </div>
        </div>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label={`${company.name} home`}>
            <img src="/assets/misc/logo-color.png" alt="" width="120" height="58" />
            <span className="brand__text">
              <strong>Gajanan Precision</strong>
              <span>Industries, Est. 1998</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main">
            {allPages.map((n) => (n.show ? (
              <NavLink key={n.to} to={n.to} end={n.to === '/'}>
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="nav__pill" transition={{ duration: 0.6, ease }} />
                    )}
                    <span>{n.label}</span>
                  </>
                )}
              </NavLink>
            ) : (
              <span key={n.to} className="nav__off" aria-disabled="true">{n.label}</span>
            )))}
          </nav>

          <button
            className={`burger${open ? ' open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } } }}
            >
              {allPages.map((n) => (
                <motion.div
                  key={n.to}
                  variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
                >
                  {n.show ? (
                    <NavLink to={n.to} end={n.to === '/'}>{n.label}</NavLink>
                  ) : (
                    <span className="nav__off" aria-disabled="true">{n.label}</span>
                  )}
                </motion.div>
              ))}
            </motion.nav>
            <motion.div
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
            >
              <a href={company.phoneHref}>{company.phone}</a>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
