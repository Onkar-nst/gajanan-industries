import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { facilityIntro, facilityStats, equipmentGroups, capabilities } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import { Reveal, Stagger, Item, Counter, RevealImage, SplitText, Eyebrow, spotlight, ease } from '../components/Motion'

function EquipmentGroup({ group, gi }) {
  const [active, setActive] = useState(0)
  const cat = group.categories[active]
  return (
    <div className="equip-group">
      <Reveal className="equip-group__title">
        <h3 className="h3">{group.group}</h3>
      </Reveal>
      <Reveal className="equip">
        <div className="equip__tabs" role="tablist" aria-label={group.group}>
          {group.categories.map((c, n) => (
            <button
              key={c.name}
              role="tab"
              aria-selected={n === active}
              className={`equip__tab${n === active ? ' active' : ''}`}
              onClick={() => setActive(n)}
            >
              {n === active && <motion.span layoutId={`tab-${gi}`} className="equip__tab-bg" transition={{ duration: 0.5, ease }} />}
              <Icon name={c.icon} size={20} />
              <span>{c.name}</span>
              <small>{c.rows.reduce((a, r) => a + r[2], 0)} units</small>
            </button>
          ))}
        </div>
        <div className="equip__panel" role="tabpanel">
          <div className="equip__head"><span>Equipment</span><span>Specifications</span><span style={{ justifySelf: 'end' }}>Quantity</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={cat.name} initial="hidden" animate="show" exit="exit"
              variants={{ show: { transition: { staggerChildren: 0.06 } }, exit: { opacity: 0, transition: { duration: 0.15 } } }}>
              {cat.rows.map(([name, spec, qty]) => (
                <motion.div
                  key={name}
                  className="equip__row"
                  variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }}
                >
                  <strong>{name}</strong>
                  <span>{spec}</span>
                  <div className="equip__qty">{String(qty).padStart(2, '0')}<small>nos</small></div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  )
}

export default function Facilities() {
  return (
    <>
      <PageHero
        crumb="Facilities"
        title={['Our', ['Facilities', 'accent']]}
        sub="State of the art manufacturing capabilities and equipment"
        img="/assets/machines/machine-2.webp"
        imgAlt="CNC vertical machining center at Gajanan Precision Industries"
        foot={['50,000+ Sq. Ft.', '100+ Machines', '24/7 Operations']}
      />

      <section className="section section--white">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <RevealImage src="/assets/machines/machine-2.webp" alt="Gajanan Precision Industries CNC shop floor" className="facility-media" />
          <div>
            <Eyebrow>Infrastructure</Eyebrow>
            <SplitText className="h2" lines={['World Class', ['Manufacturing', 'accent'], 'Infrastructure']} />
            <Reveal className="prose" delay={0.1} style={{ marginTop: 28 }}><p>{facilityIntro}</p></Reveal>
            <Reveal className="stats" delay={0.15} style={{ marginTop: 44 }}>
              {facilityStats.map((s) => (
                <div className="stat" key={s.label}>
                  <Counter value={s.value} suffix={s.suffix} display={s.display} />
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
           
            eyebrow="Equipment"
            title={['Machines on', ['our shop floor.', 'accent']]}
            lead="Select a category to view the equipment, specifications and quantities installed at our facility."
            split
          />
          {equipmentGroups.map((g, gi) => <EquipmentGroup key={g.group} group={g} gi={gi} />)}
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead eyebrow="Manufacturing Capabilities" title={['What we can', ['deliver.', 'accent']]} />
          <Stagger className="grid-4">
            {capabilities.map((c) => (
              <Item key={c.title} className="card spot" onMouseMove={spotlight}>
                <span className="card__icon"><Icon name={c.icon} /></span>
                <h3 className="h3">{c.title}</h3>
                <ul className="ticks">
                  {c.points.map((p) => <li key={p}><Check size={16} strokeWidth={2.4} />{p}</li>)}
                </ul>
                <span className="card__bar" />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
