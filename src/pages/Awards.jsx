import { awards, awardsCommitment, awardsIntro, awardsStats, certifications, highlights } from '../data/content'
import { images } from '../data/images'
import PageIntro from '../components/PageIntro'
import Head from '../ui/Head'
import NumberedList from '../ui/NumberedList'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import Stats from '../ui/Stats'
import styles from './inner.module.css'

const tidy = (s) => s.replace(/ & /g, ' and ').replace(/ \| /g, '. ')

export default function Awards() {
  return (
    <>
      <PageIntro
        label="Awards"
        title="Recognition of excellence."
        tags={['ISO 9001:2015', 'AS9100D', 'IATF 16949:2016']}
        image={{ src: images.awards, alt: 'A steel shaft being turned on a CNC lathe', caption: 'ISO 9001:2015. Certified quality' }}
      />

      <section className={`section ${styles.story}`}>
        <div>
          <Reveal as="p" className="h5 eyebrow">Recognition</Reveal>
          <SplitText as="h2" text="Honoured for quality and service" className="t-section" />
        </div>
        <div>
          <Reveal as="p" className="t-lead">{awardsIntro}</Reveal>
          <Stats items={awardsStats.map((x) => ({ value: x.display || `${x.value}${x.suffix ?? ''}`, label: x.label }))} />
        </div>
      </section>

      <section className="section paper">
        <Head label="Certifications" title="Certified to global standards" />
        <div className={styles.three}>
          {certifications.map((c, i) => (
            <Reveal key={c.code} delay={(i % 3) * 0.08} className={styles.cell}>
              <h3 className={styles.code}>{c.code}</h3>
              <p className={styles.accent}>{tidy(c.body)}</p>
              <p>{c.text}</p>
              <p className={styles.small}>{tidy(c.since)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Head label="Awards and Honours" title="A decade of honours" />
        <ol className={styles.awards}>
          {awards.map((a) => (
            <Reveal as="li" key={a.year + a.title}>
              <span className={styles.year}>{a.year}</span>
              <div>
                <h3 className="h4">{a.title}</h3>
                <p className={styles.accent}>{tidy(a.by)}</p>
              </div>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section paper">
        <div className={styles.story}>
          <div>
            <Reveal as="p" className="h5 eyebrow">Our Commitment to Excellence</Reveal>
            <SplitText as="h2" text="Raising the bar, every year" className="t-section" />
          </div>
          <Reveal>{awardsCommitment.map((p) => <p key={p.slice(0, 16)} className="t-lead">{p}</p>)}</Reveal>
        </div>
        <div className={styles.spaced}><NumberedList items={highlights} /></div>
      </section>
    </>
  )
}
