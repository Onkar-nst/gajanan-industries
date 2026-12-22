import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { clienteleIntro, clienteleStats, clientTestimonials, industries, notableClients, partnership } from '../data/content'
import { images } from '../data/images'
import { ease } from '../lib/motion'
import LogoWall from '../components/LogoWall'
import PageIntro from '../components/PageIntro'
import Testimonials from '../components/Testimonials'
import Head from '../ui/Head'
import NumberedList from '../ui/NumberedList'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import Stats from '../ui/Stats'
import styles from './inner.module.css'

const tidy = (s) => s.replace(/ & /g, ' and ')

function Sectors() {
  const [s, setS] = useState(0)
  return (
    <div className={styles.sectors}>
      <Reveal>
        {notableClients.map((x, n) => (
          <button key={x.sector} type="button" aria-pressed={n === s} className={`${styles.filter} ${n === s ? styles.filterOn : ''}`} onClick={() => setS(n)}>
            {tidy(x.sector)}<small>{x.clients.length}</small>
          </button>
        ))}
      </Reveal>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={s}
          className={styles.names}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.8, ease: ease.outQuart }}
        >
          {notableClients[s].clients.map((c) => <li key={c}>{tidy(c)}</li>)}
        </motion.ul>
      </AnimatePresence>
    </div>
  )
}

export default function Clientele() {
  return (
    <>
      <PageIntro
        label="Clientele"
        title="Trusted across every industry."
        tags={['Automotive', 'Aerospace', 'Defense']}
        image={{ src: images.clientele, alt: 'Rows of finished machined steel bushes', caption: 'Long term partnerships' }}
      />

      <section className={`section ${styles.story}`}>
        <div>
          <Reveal as="p" className="h5 eyebrow">Partnerships</Reveal>
          <SplitText as="h2" text="Serving excellence across industries" className="t-section" />
        </div>
        <div>
          <Reveal as="p" className="t-lead">{clienteleIntro}</Reveal>
          <Stats items={clienteleStats.slice(0, 3).map((x) => ({ value: x.display || `${x.value}${x.suffix ?? ''}`, label: x.label }))} />
        </div>
      </section>

      <section className="section paper">
        <Head label="Industries We Serve" title="Components for every sector" />
        <div className={styles.four}>
          {industries.map((x, i) => (
            <Reveal key={x.title} delay={(i % 4) * 0.06} className={styles.cell}>
              <h3 className="h4">{tidy(x.title)}</h3>
              <p>{x.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Head label="Notable Clients" title="In good company" center />
        <LogoWall />
        <Sectors />
      </section>

      <Testimonials items={clientTestimonials} label="What Our Clients Say" title="Trusted by the teams we supply" />

      <section className="section">
        <Head label="Our Partnership Approach" title="How we work with you" />
        <NumberedList items={partnership} />
      </section>
    </>
  )
}
