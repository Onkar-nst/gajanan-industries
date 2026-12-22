import { MotionConfig } from "motion/react";
import { useLenis } from "../components/SmoothScroll";
import { useLocation } from "react-router-dom";
import { createContext, useCallback, useContext, useEffect, useRef, useState, } from "react";
import { Header } from "./Header";
import { OffCanvasMenu } from "./OffCanvasMenu";
import styles from "./SiteShell.module.css";
const MenuContext = createContext(null);

export const useMenu = () => {
    const ctx = useContext(MenuContext);
    if (!ctx)
        throw new Error("useMenu must be used inside <SiteShell>");
    return ctx;
};

/**
 * App frame: smooth scrolling, the fixed header, the slide-out menu, and the
 * "stage" that holds page content. Opening the menu pushes the stage aside
 * and scales it down, revealing the menu behind it.
 */
export function SiteShell({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ShellInner>{children}</ShellInner>
    </MotionConfig>
  );
}

function ShellInner({ children }) {
    const [open, setOpenState] = useState(false);
    const [originY, setOriginY] = useState(0);
    // While the menu is open the page is clipped to the visible window, so it
    // reads as a card floating on black rather than an endless strip.
    const [clip, setClip] = useState();
    const lenis = useLenis();
    const { pathname } = useLocation();
    const stageRef = useRef(null);

    const setOpen = useCallback((v) => {
        if (v) {
            const stage = stageRef.current;
            const top = window.scrollY;
            const bottom = stage ? stage.offsetHeight - top - window.innerHeight : 0;
            setOriginY(top + window.innerHeight / 2);
            setClip(`inset(${top}px 0 ${Math.max(0, bottom)}px 0)`);
        }
        setOpenState(v);
    }, []);
    const toggle = useCallback(() => setOpen(!open), [open, setOpen]);

    // Freeze scrolling while the menu is open; drop the clip once the page is back.
    useEffect(() => {
        if (open) {
            lenis?.stop();
            return;
        }
        lenis?.start();
        const t = setTimeout(() => setClip(undefined), 800);
        return () => clearTimeout(t);
    }, [open, lenis]);

    // Close the menu and reset scroll when the route changes (not on first load).
    const lastPath = useRef(pathname);
    useEffect(() => {
        if (lastPath.current === pathname)
            return;
        lastPath.current = pathname;
        setOpenState(false);
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        else window.scrollTo(0, 0);
    }, [pathname, lenis]);

    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => e.key === "Escape" && setOpenState(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (<MenuContext.Provider value={{ open, setOpen, toggle }}>
      <a href="#main" className={styles.skip}>
        Skip to main content
      </a>
      <OffCanvasMenu />
      <div className={`${styles.headerLayer} ${styles.shifted} ${open ? styles.isOpen : ""}`} style={{ transformOrigin: "50% 50vh" }}>
        <Header />
      </div>
      <div ref={stageRef} className={`${styles.stage} ${styles.shifted} ${open ? styles.isOpen : ""}`} style={{ transformOrigin: `50% ${originY}px`, clipPath: clip }} inert={open ? '' : undefined}>
        {children}
      </div>
      {open && (<button type="button" className={styles.scrim} aria-label="Close menu" onClick={() => setOpenState(false)}/>)}
    </MenuContext.Provider>);
}
