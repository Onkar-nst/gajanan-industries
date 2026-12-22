import { Reveal, SplitText, Eyebrow } from './Motion'

/** eyebrow + split headline + optional lead paragraph */
export default function SectionHead({ eyebrow, title, lead, center, split, className = '' }) {
  const cls = `section-head${center ? ' section-head--center' : ''}${split ? ' section-head--split' : ''} ${className}`
  return (
    <div className={cls}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText className="h2" lines={Array.isArray(title) ? title : [title]} />
      </div>
      {lead && (
        <Reveal delay={0.15}>
          <p className="lead">{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
