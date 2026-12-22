import { Link } from "react-router-dom";
import styles from "./Buttons.module.css";

const isInternal = (href) => href.startsWith("/");

function SmartLink({ href, className, children, ...rest }) {
    return isInternal(href) ? (<Link to={href} className={className} {...rest}>
      {children}
    </Link>) : (<a href={href} className={className} {...rest}>
      {children}
    </a>);
}

/** Outlined pill whose leading line grows into an arrow on hover ("View All Projects"). */
export function ArrowButton({ href, children, className }) {
    return (<SmartLink href={href} className={`${styles.arrowBtn} ${className ?? ""}`}>
      <span className={styles.arrow} aria-hidden="true">
        <span className={styles.arrowLine}/>
        <svg className={styles.arrowHead} viewBox="0 0 8 12" fill="none">
          <path d="M1.5 1l5 5-5 5" stroke="currentColor" strokeWidth="1.3"/>
        </svg>
      </span>
      <span>{children}</span>
    </SmartLink>);
}

/** Text link with a permanent underline that wipes away and back on hover. */
export function UnderlineLink({ href, children, className }) {
    return (<SmartLink href={href} className={`${styles.underline} ${className ?? ""}`}>
      {children}
    </SmartLink>);
}

/** Solid accent pill with a circled arrow (used on the 404 page). */
export function PillButton({ href, children, className }) {
    return (<SmartLink href={href} className={`${styles.pill} ${className ?? ""}`}>
      <span>{children}</span>
      <span className={styles.pillIcon} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
          <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6"/>
        </svg>
      </span>
    </SmartLink>);
}

/** Rounded grey label ("Award Winning"). */
export function Badge({ children }) {
    return <span className={styles.badge}>{children}</span>;
}
