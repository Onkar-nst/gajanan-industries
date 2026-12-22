import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { company, productCategories } from '../data/content'
import { images } from '../data/images'
import { ease } from '../lib/motion'
import Lightbox from '../components/Lightbox'
import PageIntro from '../components/PageIntro'
import { ArrowButton, UnderlineLink } from '../ui/Buttons'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import styles from './inner.module.css'

const all = productCategories.flatMap((c) => c.items.map((p) => ({ ...p, cat: c.name, slug: c.slug, id: `${c.slug}-${p.code}` })))
const filters = [
  { slug: 'all', name: 'All products', count: all.length },
  ...productCategories.map((c) => ({ slug: c.slug, name: c.name, count: c.items.length })),
]

export default function Products() {
  const [params, setParams] = useSearchParams()
  const asked = params.get('category')
  const active = filters.some((f) => f.slug === asked) ? asked : 'all'
  const [open, setOpen] = useState(null)

  const list = useMemo(() => (active === 'all' ? all : all.filter((p) => p.slug === active)), [active])
  const select = (slug) => setParams(slug === 'all' ? {} : { category: slug }, { replace: true, preventScrollReset: true })

  return (
    <>
      <PageIntro
        label="Products"
        title="Precision components, machined to drawing."
        tags={['Engine components', 'Transmission parts', 'Forks and levers']}
        image={{ src: images.products, alt: 'Machined aluminium housings', position: 'center 85%' }}
      />

      <section className={`section ${styles.browser}`}>
        <div className={styles.side}>
          <Reveal as="p" className="h5 eyebrow">Product Categories</Reveal>
          <SplitText as="h2" text="Browse the catalogue" className="t-section" />
          <Reveal className={styles.filterGroup}>
            {filters.map((f) => (
              <button key={f.slug} type="button" aria-pressed={active === f.slug} className={`${styles.filter} ${active === f.slug ? styles.filterOn : ''}`} onClick={() => select(f.slug)}>
                {f.name}<small>{f.count}</small>
              </button>
            ))}
          </Reveal>
        </div>
        <div className={styles.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, n) => (
              <motion.button
                layout
                key={p.id}
                type="button"
                className={styles.product}
                onClick={() => setOpen(n)}
                aria-label={`View ${p.cat} ${p.code}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.8, ease: ease.outQuart }}
              >
                <span><img src={p.src} alt="" width="1200" height="800" loading="lazy" /></span>
                <strong>{p.code}</strong>
                <small>{p.cat}</small>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <section className="section paper">
        <div className={styles.quote}>
          <div>
            <Reveal as="p" className="h5 eyebrow">Request for Quote</Reveal>
            <SplitText as="h2" text="Need a component made to your drawing?" className="t-section" />
          </div>
          <Reveal className={styles.quoteLinks}>
            <ArrowButton href="/contact">Get a Quote</ArrowButton>
            <UnderlineLink href={company.phoneHref}>{company.phone}</UnderlineLink>
          </Reveal>
        </div>
      </section>

      <Lightbox items={list.map((p) => ({ src: p.src, title: p.code, meta: p.cat }))} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  )
}
