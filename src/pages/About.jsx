import { useState } from 'react'
import { coreValues, history, milestones, mission, team, vision, welcome } from '../data/content'
import { images } from '../data/images'
import Lightbox from '../components/Lightbox'
import PageIntro from '../components/PageIntro'
import buttons from '../ui/Buttons.module.css'
import { DragRow } from '../ui/DragRow'
import Head from '../ui/Head'
import { InlineImageText } from '../ui/InlineImageText'
import NumberedList from '../ui/NumberedList'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './inner.module.css'

export default function About() {
  const [org, setOrg] = useState(null)
  return (
    <>
      <PageIntro
        label="About Us"
        title="Three decades of precision engineering."
        tags={['Established 1998', 'Vasai East, Maharashtra', 'ISO 9001:2015 Certified']}
        image={{ src: images.about, alt: 'Machinist setting up a CNC machining center' }}
      />

      <section className={`section ${styles.story}`}>
        <div>
          <Reveal as="p" className="h5 eyebrow">Our History</Reveal>
          <SplitText as="h2" text="From a small workshop to a modern plant" className="t-section" />
        </div>
        <Reveal>
          {[history, ...welcome.slice(1)].map((p) => <p key={p.slice(0, 16)} className="t-lead">{p}</p>)}
        </Reveal>
      </section>

      <section className={styles.motto}>
        <Reveal as="p" className="h5 eyebrow">Our Motto</Reveal>
        <InlineImageText
          className={styles.mottoText}
          images={images.motto}
          segments={['Precision in every', ' detail, excellence', ' in every', ' product.']}
        />
      </section>

      <section className={styles.row}>
        <Head label="Milestones" title="A journey of growth" />
        <DragRow label="Milestones" trackClassName={styles.track}>
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 0.06} amount={0.05} className={styles.milestone}>
              <span className={styles.year}>{m.year}</span>
              <h3 className="h4">{m.title}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </DragRow>
      </section>

      <section className={styles.vision}>
        <Reveal as="p" className="h5 eyebrow">Our Vision</Reveal>
        <SplitText as="h2" text={vision[0]} className={styles.statement} />
        <Reveal as="p" className="t-lead">{vision[1]}</Reveal>
      </section>

      <section className={styles.mission}>
        <ParallaxImage src={images.mission} alt="Drilling a machined aluminium plate" className={styles.missionImg} speed={12} scaleIn sizes="(max-width: 999px) 90vw, 45vw" />
        <div>
          <Reveal as="p" className="h5 eyebrow">Our Mission</Reveal>
          <SplitText as="h2" text="What drives us every day" className="t-section" />
          <ul className={styles.ruled}>
            {mission.map((m) => (
              <Reveal as="li" key={m.title}>
                <h3 className="h6">{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section paper">
        <Head label="Top Management" title="The people behind the precision">
          <button type="button" className={buttons.underline} onClick={() => setOrg(0)}>Organisation chart</button>
        </Head>
        <div className={styles.four}>
          {team.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className={styles.person}>
              <div><img src={t.img} alt={t.name} width="900" height="900" loading="lazy" /></div>
              <h3 className="h4">{t.name}</h3>
              <p>{t.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Head label="Our Core Values" title="What we stand for" />
        <NumberedList items={coreValues} />
      </section>

      <Lightbox
        items={[{ src: '/assets/misc/org-chart.webp', title: 'Organisation Chart', meta: 'Scroll to explore' }]}
        index={org}
        onChange={setOrg}
        onClose={() => setOrg(null)}
        scrollable
      />
    </>
  )
}
