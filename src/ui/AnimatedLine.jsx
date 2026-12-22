import { motion } from "motion/react";
import { ease } from "../lib/motion";

/** Full-width 1px rule that draws itself from left to right. */
export function AnimatedLine({ color = "var(--c-black)", space = 45 }) {
    return (<div style={{ paddingBlock: space / 2 }} aria-hidden="true">
      <motion.div style={{ height: 1, background: color, transformOrigin: "left" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 1 }} transition={{ duration: 1.6, ease: ease.outQuart }}/>
    </div>);
}
