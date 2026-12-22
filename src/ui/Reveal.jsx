import { motion } from "motion/react";
import { ease, duration, viewportOnce } from "../lib/motion";

const offsets = {
    up: { y: 60 },
    right: { x: 80 },
    left: { x: -80 },
    none: {},
};

/** Column / element entrance animation: fade in while sliding into place. */
export function Reveal({ children, from = "up", delay = 0, className, style, as = "div", amount, immediate = false }) {
    const Comp = motion[as];
    return (<Comp className={className} style={style} initial={{ opacity: 0, ...offsets[from] }} {...(immediate
        ? { animate: { opacity: 1, x: 0, y: 0 } }
        : { whileInView: { opacity: 1, x: 0, y: 0 }, viewport: amount ? { once: true, amount } : viewportOnce })} transition={{ duration: duration.entrance, ease: ease.outQuart, delay }}>
      {children}
    </Comp>);
}
