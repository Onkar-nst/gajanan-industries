import { motion, useInView } from "motion/react";
import { Fragment, useRef } from "react";
import { ease, duration } from "../lib/motion";
import styles from "./SplitText.module.css";

/**
 * Splits text into words (and optionally letters) and reveals them on scroll.
 * Screen readers get the plain sentence via aria-label.
 */
export function SplitText({ text, as: Tag = "div", className, style, effect = "line", stagger = true, delay = 0, immediate = false, letterStagger = 0.035, }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.2 });
    const show = immediate || inView;
    const words = text.split(" ");

    // Index of each word's first letter, so letters stagger across the whole line.
    const starts = words.map((_, i) => words.slice(0, i).reduce((n, w) => n + Array.from(w).length, 0));

    return (<Tag ref={ref} className={`${styles.root} ${className ?? ""}`} style={style} aria-label={text}>
      {words.map((word, wi) => {
            const wordDelay = delay + (stagger ? wi * (effect === "fade" ? 0.025 : 0.07) : 0);

            if (effect === "letter") {
                const letters = Array.from(word);
                const start = starts[wi];
                return (<Fragment key={wi}>
            <span className={styles.word} aria-hidden="true">
              {letters.map((ch, li) => (<span key={li} className={styles.mask}>
                  <motion.span className={styles.inner} initial={{ y: "110%" }} animate={show ? { y: "0%" } : undefined} transition={{
                            duration: duration.reveal,
                            ease: ease.reveal,
                            delay: delay + (start + li) * letterStagger,
                        }}>
                    {ch}
                  </motion.span>
                </span>))}
            </span>
            {wi < words.length - 1 ? " " : null}
            </Fragment>);
            }

            const variants = effect === "fade"
                ? { hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }
                : { hidden: { y: "110%" }, shown: { y: "0%" } };

            return (<Fragment key={wi}>
          <span className={styles.word} aria-hidden="true">
            <span className={effect === "fade" ? styles.plain : styles.mask}>
              <motion.span className={styles.inner} variants={variants} initial="hidden" animate={show ? "shown" : "hidden"} transition={{
                    duration: effect === "fade" ? 0.9 : duration.reveal,
                    ease: ease.reveal,
                    delay: wordDelay,
                }}>
                {word}
              </motion.span>
            </span>
          </span>
          {wi < words.length - 1 ? " " : null}
          </Fragment>);
        })}
    </Tag>);
}
