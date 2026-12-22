import { motion } from "motion/react";
import { ease } from "../lib/motion";
import styles from "./HighlightedText.module.css";

/** Heading with one key phrase in bold; a soft highlight sweeps in behind that phrase on scroll. */
export function HighlightedText({ before, mark, after, className }) {
    return (<h3 className={`${styles.text} ${className ?? ""}`}>
      {before}
      <motion.strong className={styles.mark} initial={{ backgroundSize: "0% 100%" }} whileInView={{ backgroundSize: "100% 100%" }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 1.4, ease: ease.outQuart, delay: 0.2 }}>
        {mark}
      </motion.strong>
      {after}
    </h3>);
}
