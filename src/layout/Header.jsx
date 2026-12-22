import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { allPages, company } from "../data/content";
import { useMenu } from "./SiteShell";
import styles from "./Header.module.css";

/**
 * Fixed header: the menu sits in the bar on desktop and behind the round button on smaller screens.
 * At the top of a page it is transparent and reads the section
 * underneath it: any element marked data-header="light" (dark imagery) turns
 * the logo white. After scrolling it becomes a solid white bar.
 */
export function Header() {
    const { open, toggle } = useMenu();
    const { pathname } = useLocation();
    const ref = useRef(null);
    const [light, setLight] = useState(false);
    // Once the page has scrolled, the header gets a solid bar so it never sits on top of content.
    const [solid, setSolid] = useState(false);

    useEffect(() => {
        let frame = 0;
        const check = () => {
            frame = 0;
            const header = ref.current;
            const layer = header?.parentElement;
            if (!header || !layer)
                return;
            const y = header.getBoundingClientRect().height / 2;
            const under = document
                .elementsFromPoint(window.innerWidth / 2, y)
                .find((el) => !layer.contains(el));
            const zone = under?.closest("[data-header]");
            setLight(zone?.dataset.header === "light");
            setSolid(window.scrollY > 24);
        };
        const onScroll = () => {
            if (!frame)
                frame = requestAnimationFrame(check);
        };
        check();
        // Re-check after route content paints.
        const t = setTimeout(check, 120);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            clearTimeout(t);
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [pathname]);

    return (<header ref={ref} className={`${styles.header} ${solid ? styles.solid : light ? styles.light : ""}`}>
      <Link to="/" className={styles.logo} aria-label={`${company.name} home`}>
        <img src={`/assets/misc/logo-${light && !solid ? "white" : "color"}.png`} alt="" width="79" height="38" /><span className={styles.name}>Gajanan Precision<small>Industries, Est. 1998</small></span>
      </Link>

      <nav className={styles.links} aria-label="Main">
        {allPages.map((item) => item.show ? (<NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>
            {item.label}
          </NavLink>) : (<span key={item.to} className={`${styles.link} ${styles.off}`} aria-disabled="true">{item.label}</span>))}
      </nav>

      <div className={styles.actions}>
        <a href={company.phoneHref} className={styles.phone}>
          <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
            <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>
          </svg>
          <span className={styles.phoneText}>{company.phone}</span>
        </a>

        <button type="button" className={`${styles.menuBtn} ${open ? styles.menuOpen : ""}`} onClick={toggle} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span className={styles.lines} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>);
}
