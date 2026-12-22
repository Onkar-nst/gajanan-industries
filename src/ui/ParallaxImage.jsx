import Photo from "./Photo";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { ease } from "../lib/motion";
import styles from "./ParallaxImage.module.css";

/**
 * An image that drifts slower than the page as you scroll (background parallax).
 * The box sets the size; the photo inside is oversized so edges never show.
 */
export function ParallaxImage({ src, alt, className, style, speed = 8, scaleIn = false, sizes = "100vw", priority, objectPosition = "center", }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [`-${speed / 2}%`, `${speed / 2}%`]);

    return (<div ref={ref} className={`${styles.box} ${className ?? ""}`} style={style}>
      <motion.div className={styles.layer} style={{ y: reduce ? 0 : y, top: `-${speed / 2}%`, bottom: `-${speed / 2}%` }}>
        <motion.div className={styles.zoom} initial={scaleIn && !reduce ? { scale: 1.25 } : false} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1.8, ease: ease.outQuart }}>
          <Photo src={src} alt={alt} sizes={sizes} priority={priority} style={{ objectPosition }}/>
        </motion.div>
      </motion.div>
    </div>);
}
