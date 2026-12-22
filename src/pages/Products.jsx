import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ZoomIn, ArrowUpRight, Cog, Settings2, Wrench, Phone } from 'lucide-react'
import { productCategories, company } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Lightbox from '../components/Lightbox'
import { Reveal, SplitText, Eyebrow, ease } from '../components/Motion'

const all = productCategories.flatMap((c) => c.items.map((p) => ({ ...p, cat: c.name, slug: c.slug, id: `${c.slug}-${p.code}` })))
const picks = { 'engine-components': 2, forks: 3, levers: 2, shafts: 1, 'transmission-components': 1 }

/** Hero artwork: one component per category, turning slowly on the dial disc. */
function Showcase() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % productCategories.length), 3200)
    return () => clearInterval(id)
  }, [])
  const c = productCategories[i]
  return (
    <>
      <div className="show" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={c.slug}
            src={`/assets/products/${c.slug}/${picks[c.slug]}.webp`}
            alt=""
            initial={{ opacity: 0, scale: 0.82, rotate: -16 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.06, rotate: 12 }}
            transition={{ duration: 0.9, ease }}
          />
        </AnimatePresence>
      </div>
      <div className="show__label">
        <AnimatePresence mode="wait">
          <motion.span key={c.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            {c.name}
          </motion.span>
        </AnimatePresence>
      </div>
    </>
  )
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'all'
  const [open, setOpen] = useState(null)

  const list = useMemo(() => (active === 'all' ? all : all.filter((p) => p.slug === active)), [active])
  const select = (slug) => setParams(slug === 'all' ? {} : { category: slug }, { replace: true, preventScrollReset: true })

  const filters = [{ slug: 'all', name: 'All products', count: all.length }, ...productCategories.map((c) => ({ slug: c.slug, name: c.name, count: c.items.length }))]

  return (
    <>
      <PageHero
        crumb="Products"
        title={['Precision components,', ['machined to drawing.', 'accent']]}
        chips={[[Cog, 'Engine components'], [Settings2, 'Transmission parts'], [Wrench, 'Forks and levers']]}
        art={<Showcase />}
      />

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Product Categories" title={['Browse the', ['catalogue.', 'accent']]} />

          <LayoutGroup>
            <Reveal className="pills" y={20} role="tablist" aria-label="Product categories">
              {filters.map((f) => (
                <button
                  key={f.slug}
                  role="tab"
                  aria-selected={active === f.slug}
                  className={`pill${active === f.slug ? ' active' : ''}`}
                  onClick={() => select(f.slug)}
                >
                  {active === f.slug && <motion.span layoutId="pill-bg" className="pill__bg" transition={{ duration: 0.5, ease }} />}
                  <span>{f.name}</span>
                  <small>{f.count}</small>
                </button>
              ))}
            </Reveal>

            <motion.div layout className="pgrid">
              <AnimatePresence mode="popLayout">
                {list.map((p, n) => (
                  <motion.button
                    layout
                    key={p.id}
                    className="pcard"
                    onClick={() => setOpen(n)}
                    aria-label={`View ${p.cat} ${p.code}`}
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease, delay: Math.min(n, 12) * 0.03 } }}
                    exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                  >
                    <span className="pcard__media">
                      <img src={p.src} alt={`${p.cat} ${p.code}`} loading="lazy" />
                    </span>
                    <span className="pcard__body">
                      <span>
                        <strong>{p.code}</strong>
                        <small>{p.cat}</small>
                      </span>
                      <span className="pcard__zoom"><ZoomIn size={16} /></span>
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="pcta">
            <span className="touch__ring" aria-hidden="true" />
            <span className="touch__ring touch__ring--2" aria-hidden="true" />
            <div>
              <Eyebrow>Request for Quote</Eyebrow>
              <SplitText className="h2" lines={['Need a component', ['made to your drawing?', 'accent']]} />
            </div>
            <div className="pcta__actions">
              <Link to="/contact" className="btn btn--light">Get a Quote <ArrowUpRight size={16} /></Link>
              <a href={company.phoneHref} className="btn btn--ghost-light"><Phone size={16} /> {company.phone}</a>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox
        items={list.map((p) => ({ src: p.src, title: p.code, meta: p.cat }))}
        index={open}
        onChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </>
  )
}
