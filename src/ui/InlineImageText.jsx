import Photo from "./Photo";
import { motion, useInView } from "motion/react";
import { Fragment, useRef } from "react";
import { ease } from "../lib/motion";
import styles from "./InlineImageText.module.css";

/**
 * A sentence with small rounded photos set into the line, revealed with an
 * expanding circle when the block scrolls into view.
 */
export function InlineImageText({ segments, images, className }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });

    return (<h2 ref={ref} className={`${styles.text} ${className ?? ""}`}>
      {segments.map((seg, i) => (<Fragment key={i}>
          {seg}
          {i < segments.length - 1 && images[i] && (<motion.span className={styles.image} initial={{ clipPath: "circle(0% at 50% 50%)" }} animate={inView ? { clipPath: "circle(42% at 50% 50%)" } : undefined} transition={{ duration: 1.4, ease: ease.outQuart, delay: 0.2 + i * 0.15 }} aria-hidden="true">
              <Photo src={images[i]} alt="" sizes="120px"/>
            </motion.span>)}
        </Fragment>))}
    </h2>);
}
