import { ScrollParallax } from "./ScrollParallax";
import styles from "./ScrollingText.module.css";

/** Endless marquee of large text, optionally outlined, drifting further as you scroll. */
export function ScrollingText({ text, repeat = 4, direction = "ltr", speed = 60, outline = false, color = "var(--c-black)", scrollDrift = 0, className, style, }) {
    const copies = Array.from({ length: repeat }, () => text);
    const track = (key) => (<div key={key} className={styles.track} aria-hidden="true">
      {copies.map((t, i) => (<span key={i} className={styles.item}>
          {t}&nbsp;
        </span>))}
    </div>);

    return (<div className={`${styles.root} ${outline ? styles.outline : ""} ${className ?? ""}`} style={{ ...style, ["--text"]: color, ["--loop"]: `${speed}s` }}>
      <span className="sr-only">{text}</span>
      <ScrollParallax axis="x" distance={scrollDrift}>
        <div className={`${styles.marquee} ${direction === "rtl" ? styles.rtl : ""}`}>
          {track("a")}
          {track("b")}
        </div>
      </ScrollParallax>
    </div>);
}
