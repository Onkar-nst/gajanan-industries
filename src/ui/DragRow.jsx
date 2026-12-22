import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HoverCursor } from "./HoverCursor";
import { ease } from "../lib/motion";
import styles from "./DragRow.module.css";

const DragIcon = (<svg viewBox="0 0 40 16" width="30" height="12" fill="none" aria-hidden="true">
    <path d="M7 1L1 8l6 7M33 1l6 7-6 7" stroke="currentColor" strokeWidth="1.8"/>
  </svg>);

/**
 * A row of slides you drag sideways, as on the home page carousel. It starts at
 * the page's left gutter and runs off the right edge. Arrow keys step through it,
 * and a drag never counts as a click on a slide.
 */
export function DragRow({ children, label, trackClassName }) {
    const viewport = useRef(null);
    const track = useRef(null);
    const moved = useRef(false);
    const [limit, setLimit] = useState(0);
    const [dragging, setDragging] = useState(false);
    const x = useMotionValue(0);

    useEffect(() => {
        const measure = () => {
            if (!viewport.current || !track.current)
                return;
            const max = Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
            setLimit(max);
            if (-x.get() > max)
                x.set(-max);
        };
        measure();
        const ro = new ResizeObserver(measure);
        if (viewport.current)
            ro.observe(viewport.current);
        if (track.current)
            ro.observe(track.current);
        return () => ro.disconnect();
    }, [x]);

    const step = (dir) => {
        const slide = track.current?.firstElementChild;
        const w = slide ? slide.offsetWidth + 20 : 300;
        const next = Math.min(0, Math.max(-limit, x.get() - dir * w));
        animate(x, next, { duration: 0.8, ease: ease.outQuart });
    };

    return (<HoverCursor content={DragIcon} hideCursor pressScale size={70}>
      <div ref={viewport} className={styles.viewport} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={`${label} — use arrow keys to scroll`} onKeyDown={(e) => {
            if (e.key === "ArrowRight")
                step(1);
            if (e.key === "ArrowLeft")
                step(-1);
        }} onClickCapture={(e) => {
            if (moved.current) {
                e.preventDefault();
                e.stopPropagation();
                moved.current = false;
            }
        }}>
        <motion.div ref={track} className={`${styles.track} ${dragging ? styles.dragging : ""} ${trackClassName ?? ""}`} style={{ x }} drag="x" dragConstraints={{ left: -limit, right: 0 }} dragElastic={0.12} dragTransition={{ power: 0.35, timeConstant: 320 }} onDragStart={() => {
            moved.current = true;
            setDragging(true);
        }} onDragEnd={() => {
            setDragging(false);
            // A click fires right after a drag ends; forget the drag once it has passed.
            setTimeout(() => (moved.current = false), 50);
        }}>
          {children}
        </motion.div>
      </div>
    </HoverCursor>);
}
