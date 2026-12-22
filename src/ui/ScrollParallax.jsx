import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";

/** Moves its content along one axis as the page scrolls past it. */
export function ScrollParallax({ children, distance = 120, axis = "y", className, style }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const value = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2]);

    return (<motion.div ref={ref} className={className} style={{ ...style, [axis]: reduce ? 0 : value }}>
      {children}
    </motion.div>);
}
