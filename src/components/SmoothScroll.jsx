import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const LenisCtx = createContext(null)
export const useLenis = () => useContext(LenisCtx)

export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ duration: 1.15, autoRaf: true, anchors: true })
    ref.current = l
    setLenis(l)
    return () => l.destroy()
  }, [])
  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>
}

/** Stop page scrolling while an overlay is open. */
export function useScrollLock(locked) {
  const lenis = useLenis()
  useEffect(() => {
    if (!locked) return
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      document.body.style.overflow = prev
    }
  }, [locked, lenis])
}
