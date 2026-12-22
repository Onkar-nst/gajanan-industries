import { Reveal } from './Reveal'
import { SplitText } from './SplitText'

/** Small uppercase label over a light headline, with an optional action on the right. */
export default function Head({ label, title, center = false, children }) {
  return (
    <div className={`head${center ? ' head--center' : ''}`}>
      <div>
        <Reveal as="p" className="h5 eyebrow">{label}</Reveal>
        <SplitText as="h2" text={title} className="t-section" />
      </div>
      {children && <Reveal delay={0.15}>{children}</Reveal>}
    </div>
  )
}
