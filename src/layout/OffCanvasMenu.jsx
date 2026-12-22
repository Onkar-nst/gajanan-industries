import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { allPages, company } from "../data/content";
import { ease } from "../lib/motion";
import { useMenu } from "./SiteShell";
import styles from "./OffCanvasMenu.module.css";

/** Black menu column revealed when the page slides aside. */
export function OffCanvasMenu() {
    const { open, setOpen } = useMenu();
    const { pathname } = useLocation();
    const firstLink = useRef(null);

    useEffect(() => {
        if (open) {
            const t = setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 350);
            return () => clearTimeout(t);
        }
    }, [open]);

    return (<aside id="site-menu" className={`${styles.menu} ${open ? styles.open : ""}`} aria-hidden={!open} inert={open ? undefined : ''} aria-label="Site menu">
      <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close menu">
        <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8"/>
        </svg>
      </button>

      <nav className={styles.nav}>
        <ul>
          {allPages.map((item, i) => {
            const current = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (<li key={item.to} className={styles.item}>
                <motion.span className={styles.itemInner} initial={false} animate={open ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 }} transition={{
                    duration: open ? 0.9 : 0.3,
                    ease: ease.outQuart,
                    delay: open ? 0.25 + i * 0.07 : 0,
                }}>
                  {item.show ? (<Link ref={i === 0 ? firstLink : undefined} to={item.to} className={`${styles.link} ${current ? styles.current : ""}`} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>) : (<span className={`${styles.link} ${styles.off}`} aria-disabled="true">{item.label}</span>)}
                </motion.span>
              </li>);
        })}
        </ul>
      </nav>

      <motion.div className={styles.meta} initial={false} animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.8, ease: ease.outQuart, delay: open ? 0.55 : 0 }}>
        <a href={company.phoneHref}>{company.phone}</a>
        <a href={`mailto:${company.email}`}>{company.email}</a>
        <span>Monday to Saturday, 9:00 AM to 6:00 PM</span>
        <a href={company.mapLink} target="_blank" rel="noreferrer">Vasai East, Maharashtra 401208</a>
      </motion.div>
    </aside>);
}
