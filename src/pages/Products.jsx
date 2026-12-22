import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ZoomIn, ArrowUpRight } from 'lucide-react'
import { productCategories } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Lightbox from '../components/Lightbox'
import { Reveal, SplitText, Eyebrow, ease } from '../components/Motion'

const all = productCategories.flatMap((c) => c.items.map((p) => ({ ...p, cat: c.name, slug: c.slug, id: `${c.slug}-${p.code}` })))

export default function Products() {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'all'
  const [open, setOpen] = useState(null)

  const list = useMemo(() => (active === 'all' ? all : all.filter((p) => p.slug === active)), [active])
  const select = (slug) => setParams(slug === 'all' ? {} : { category: slug }, { replace: true, preventScrollReset: true })

  const filters = [{ slug: 'all', name: 'All Products', count: all.length }, ...productCategories.map((c) => ({ slug: c.slug, name: c.name, count: c.items.length }))]

  return (
    <>
      <PageHero
        crumb="Products"
        title={['Our', ['Products', 'accent']]}
        sub="Browse our comprehensive range of precision engineered components"
        foot={[`${all.length} Components`, `${productCategories.length} Categories`, 'CNC Precision Machined']}
      />

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Product Categories" title={['Precision', ['components.', 'accent']]} split
            lead="Select a category to filter. Click any component to view it larger." />

          <LayoutGroup>
            <Reveal className="filters" y={20} role="tablist" aria-label="Product categories">
              {filters.map((f) => (
                <button
                  key={f.slug}
                  role="tab"
                  aria-selected={active === f.slug}
                  className={`filter${active === f.slug ? ' active' : ''}`}
                  onClick={() => select(f.slug)}
                >
                  {active === f.slug && <motion.span layoutId="filter-bg" className="filter__bg" transition={{ duration: 0.5, ease }} />}
                  <span>{f.name}</span>
                  <small>{String(f.count).padStart(2, '0')}</small>
                </button>
              ))}
            </Reveal>

            <motion.div layout className="product-grid">
              <AnimatePresence mode="popLayout">
                {list.map((p, n) => (
                  <motion.button
                    layout
                    key={p.id}
                    className="product"
                    onClick={() => setOpen(n)}
                    aria-label={`View ${p.cat} ${p.code}`}
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease, delay: Math.min(n, 12) * 0.03 } }}
                    exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                  >
                    <div className="product__media">
                      <img src={p.src} alt={`${p.cat} ${p.code}`} loading="lazy" />
                    </div>
                    <div className="product__body">
                      <div>
                        <div className="product__code">{p.code}</div>
                        <div className="product__cat">{p.cat}</div>
                      </div>
                      <span className="product__zoom"><ZoomIn size={16} /></span>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <Eyebrow>Request for Quote</Eyebrow>
              <SplitText className="h2" lines={['Need a component', 'made to your drawing?']} />
            </div>
            <Link to="/contact" className="btn btn--light">
              Get a Quote <ArrowUpRight size={16} />
            </Link>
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
