import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { capabilities, equipmentGroups, facilityIntro } from '../data/content'
import { images } from '../data/images'
import { ease } from '../lib/motion'
import PageIntro from '../components/PageIntro'
import { Badge } from '../ui/Buttons'
import Head from '../ui/Head'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './inner.module.css'

const tidy = (s) => s.replace(/ & /g, ' and ')
const groupNames = ['Metalworking and fabrication', 'Other equipment']

function Equipment() {
  const [[g, c], pick] = useState([0, 0])
  const cat = equipmentGroups[g].categories[c]

  return (
    <section className={`section ${styles.browser}`}>
      <div className={styles.side}>
        <Reveal as="p" className="h5 eyebrow">Equipment</Reveal>
        <SplitText as="h2" text="Machines on our shop floor" className="t-section" />
        <Reveal>
          {equipmentGroups.map((group, gi) => (
            <div key={group.group} className={styles.filterGroup}>
              <h3 className="label">{groupNames[gi]}</h3>
              {group.categories.map((x, ci) => {
                const on = gi === g && ci === c
                return (
                  <button key={x.name} type="button" aria-pressed={on} className={`${styles.filter} ${on ? styles.filterOn : ''}`} onClick={() => pick([gi, ci])}>
                    {tidy(x.name)}<small>{x.rows.reduce((a, r) => a + r[2], 0)}</small>
                  </button>
                )
              })}
            </div>
          ))}
        </Reveal>
      </div>
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.table
            key={`${g}-${c}`}
            className={styles.table}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.8, ease: ease.outQuart }}
          >
            <caption className="h3">{tidy(cat.name)}</caption>
            <thead><tr><th scope="col">Equipment</th><th scope="col">Specifications</th><th scope="col">Qty</th></tr></thead>
            <tbody>
              {cat.rows.map(([name, spec, qty]) => (
                <tr key={name}><th scope="row">{tidy(name)}</th><td>{spec}</td><td>{qty}</td></tr>
              ))}
            </tbody>
          </motion.table>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default function Facilities() {
  return (
    <>
      <PageIntro
        label="Facilities"
        title="World class manufacturing infrastructure."
        tags={['CNC machining', 'Heat treatment', 'Inspection lab']}
        image={{ src: images.facilities, alt: 'CNC machining centers on a bright shop floor' }}
      />

      <section className={`section ${styles.story}`}>
        <div>
          <Reveal as="p" className="h5 eyebrow">Infrastructure</Reveal>
          <SplitText as="h2" text="Everything under one roof" className="t-section" />
        </div>
        <div>
          <Reveal as="p" className="t-lead">{facilityIntro}</Reveal>
          <Reveal className="badges">
            {equipmentGroups.flatMap((x) => x.categories).map((x) => <Badge key={x.name}>{tidy(x.name)}</Badge>)}
          </Reveal>
        </div>
      </section>

      <ParallaxImage src={images.capabilities} alt="Milling a precision part" className={styles.band} speed={16} />

      <Equipment />

      <section className="section paper">
        <Head label="Manufacturing Capabilities" title="What we can deliver" />
        <div className={styles.two}>
          {capabilities.map((x, i) => (
            <Reveal key={x.title} delay={(i % 2) * 0.1} className={styles.spec}>
              <h3 className="h3">{x.title}</h3>
              <dl>
                {x.points.map((p) => {
                  const m = p.match(/^([^:]+):\s(.+)$/) // "Label: value"; "ISO 9001:2015" stays whole
                  return m ? <div key={p}><dt>{m[1]}</dt><dd>{m[2]}</dd></div> : <div key={p}><dd>{p}</dd></div>
                })}
              </dl>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
