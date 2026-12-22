import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { ease as curves } from '../lib/motion'
import { useScrollLock } from './SmoothScroll'

const ease = curves.outQuart

/**
 * items: [{ src, title, meta }]
 * index: open index or null
 */
export default function Lightbox({ items, index, onChange, onClose, scrollable = false }) {
  const open = index !== null && index !== undefined
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (items.length > 1 && e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (items.length > 1 && e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onChange, onClose])

  const item = open ? items[index] : null
  // On <body>, so it sits above the fixed header.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <button className="icon-btn lightbox__close" onClick={onClose} aria-label="Close"><X size={20} /></button>
          {items.length > 1 && (
            <>
              <button className="icon-btn lightbox__prev" aria-label="Previous"
                onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length) }}>
                <ChevronLeft size={20} />
              </button>
              <button className="icon-btn lightbox__next" aria-label="Next"
                onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length) }}>
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <motion.figure
            className="lightbox__fig"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className={`lightbox__img${scrollable ? ' lightbox__img--scroll' : ''}`} data-lenis-prevent>
              <AnimatePresence mode="wait">
                <motion.img
                  key={item.src}
                  src={item.src}
                  alt={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease }}
                />
              </AnimatePresence>
            </div>
            <figcaption className="lightbox__cap">
              <strong>{item.title}</strong>
              <span>{item.meta}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
