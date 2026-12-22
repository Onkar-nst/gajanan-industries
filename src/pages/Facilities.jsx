import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Cog, Flame, Microscope, Factory } from 'lucide-react'
import { facilityIntro, equipmentGroups, capabilities } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Dial from '../components/Dial'
import { Reveal, Stagger, Item, SplitText, Eyebrow, spotlight, ease } from '../components/Motion'

const tidy = (s) => s.replace(/ & /g, ' and ')

function Equipment() {
  const [g, setG] = useState(0)
  const [c, setC] = useState(0)
  const group = equipmentGroups[g]
  const cat = group.categories[c]
  const pickGroup = (n) => { setG(n); setC(0) }

  return (
    <section className="section section--paper">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Equipment" title={['Machines on', ['our shop floor.', 'accent']]} />
          <Reveal delay={0.1}>
            <LayoutGroup id="eq-groups">
              <div className="seg" role="tablist" aria-label="Equipment groups">
                {equipmentGroups.map((x, n) => (
                  <button key={x.group} role="tab" aria-selected={n === g} className={`seg__btn${n === g ? ' active' : ''}`} onClick={() => pickGroup(n)}>
                    {n === g && <motion.span layoutId="seg-bg" className="seg__bg" transition={{ duration: 0.5, ease }} />}
                    <span>{n === 0 ? 'Metalworking and fabrication' : 'Other equipment'}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </Reveal>
        </div>

        <Reveal className="eq3" y={50}>
          <LayoutGroup id="eq-cats">
            <div className="eq3__cats" role="tablist" aria-label={tidy(group.group)}>
              {group.categories.map((x, n) => (
                <button key={x.name} role="tab" aria-selected={n === c} className={`eq3__cat${n === c ? ' active' : ''}`} onClick={() => setC(n)}>
                  {n === c && <motion.span layoutId="eq-cat-bg" className="eq3__cat-bg" transition={{ duration: 0.5, ease }} />}
                  <span className="eq3__ci"><Icon name={x.icon} size={19} strokeWidth={1.7} /></span>
                  <span className="eq3__cn">{tidy(x.name)}</span>
                  <small>{x.rows.reduce((a, r) => a + r[2], 0)} units</small>
                </button>
              ))}
            </div>
          </LayoutGroup>

          <div className="eq3__panel" role="tabpanel">
            <div className="eq3__ptitle">
              <span className="eq3__pi"><Icon name={cat.icon} size={22} strokeWidth={1.6} /></span>
              <h3>{tidy(cat.name)}</h3>
            </div>
            <div className="eq3__head"><span>Equipment</span><span>Specifications</span><span>Qty</span></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${g}-${c}`}
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{ show: { transition: { staggerChildren: 0.05 } }, exit: { opacity: 0, transition: { duration: 0.15 } } }}
              >
                {cat.rows.map(([name, spec, qty]) => (
                  <motion.div
                    key={name}
                    className="eq3__row"
                    variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }}
                  >
                    <strong>{tidy(name)}</strong>
                    <span>{spec}</span>
                    <b>{qty}</b>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Facilities() {
  const cats = equipmentGroups.flatMap((x) => x.categories)
  return (
    <>
      <PageHero
        crumb="Facilities"
        title={['World class', 'manufacturing', ['infrastructure.', 'accent']]}
        chips={[[Cog, 'CNC machining'], [Flame, 'Heat treatment'], [Microscope, 'Inspection lab']]}
        img="/assets/machines/machine-3.webp"
        imgAlt="Winner CNC vertical machining center at the Gajanan Precision plant"
        tag={<><Factory size={14} /> Inside our shop floor</>}
      />

      <section className="section section--white">
        <div className="container story">
          <div className="story__head">
            <Eyebrow>Infrastructure</Eyebrow>
            <SplitText className="h2" lines={['Everything under', ['one roof.', 'accent']]} />
          </div>
          <div className="story__body">
            <Reveal delay={0.1}><p>{facilityIntro}</p></Reveal>
            <Stagger className="story__chips" gap={0.04}>
              {cats.map((x) => (
                <Item key={x.name} className="lchip">
                  <Icon name={x.icon} size={16} strokeWidth={1.7} />
                  {tidy(x.name)}
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <Equipment />

      <section className="section section--white">
        <div className="container">
          <div className="caps">
            <div className="caps__dial" aria-hidden="true"><Dial ticks={90} every={9} opacity={0.2} /></div>
            <div className="caps__head">
              <Eyebrow>Manufacturing Capabilities</Eyebrow>
              <SplitText className="h2" lines={['What we can', ['deliver.', 'accent']]} />
            </div>
            <Stagger className="caps__grid" gap={0.1}>
              {capabilities.map((x) => (
                <Item key={x.title} className="caps__card spot" onMouseMove={spotlight}>
                  <span className="caps__icon"><Icon name={x.icon} size={22} strokeWidth={1.6} /></span>
                  <h3 className="h3">{x.title}</h3>
                  <dl className="caps__specs">
                    {x.points.map((p) => {
                      const m = p.match(/^([^:]+):\s(.+)$/) // "Label: value"; "ISO 9001:2015" stays whole
                      return m ? (
                        <div key={p}><dt>{m[1]}</dt><dd>{m[2]}</dd></div>
                      ) : (
                        <div key={p}><dd>{p}</dd></div>
                      )
                    })}
                  </dl>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    </>
  )
}
