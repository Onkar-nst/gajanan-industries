import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useState } from "react";
import styles from "./HoverCursor.module.css";

/**
 * Wraps an area and shows a coloured circle that trails the mouse while
 * hovering it. Only appears for fine pointers (mouse / trackpad).
 */
export function HoverCursor({ children, content, color = "var(--c-accent)", textColor = "#fff", size = 90, hideCursor = false, pressScale = false, className, style, }) {
    const [active, setActive] = useState(false);
    const [pressed, setPressed] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
    const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

    const move = (e) => {
        if (e.pointerType !== "mouse")
            return;
        x.set(e.clientX);
        y.set(e.clientY);
        if (!active)
            setActive(true);
    };

    return (<div className={`${className ?? ""} ${hideCursor && active ? styles.noCursor : ""}`} style={style} onPointerMove={move} onPointerEnter={move} onPointerLeave={() => {
            setActive(false);
            setPressed(false);
        }} onPointerDown={() => pressScale && setPressed(true)} onPointerUp={() => setPressed(false)}>
      {children}
      <AnimatePresence>
        {active && (<motion.div className={styles.cursor} style={{ x: sx, y: sy, width: size, height: size, background: color, color: textColor }} initial={{ scale: 0, opacity: 0 }} animate={{ scale: pressed ? 0.8 : 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }} aria-hidden="true">
            {content}
          </motion.div>)}
      </AnimatePresence>
    </div>);
}
