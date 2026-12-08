import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Spider from './Spider'

const words = ['AI Engineer', 'Agentic AI', 'Voice Agents', 'LLM Applications', 'Computer Vision', 'Tool Calling', 'Python']

function Row({ dark, cls }) {
  const items = [...words, ...words]
  return (
    <div className={`flex w-max ${cls}`}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center">
          {items.map((w, i) => (
            <span key={i} className="flex items-center gap-6 px-6 font-display text-lg uppercase tracking-wide md:text-2xl">
              {w} <Spider className={`h-5 w-5 ${dark ? 'text-crimson' : 'text-ink'}`} />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

// Two crossed, endlessly scrolling bands
export default function Ribbons() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.rib-a', { xPercent: -50, duration: 40, repeat: -1, ease: 'none' })
      gsap.fromTo('.rib-b', { xPercent: -50 }, { xPercent: 0, duration: 46, repeat: -1, ease: 'none' })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root} className="relative h-40 overflow-hidden md:h-52" aria-hidden="true">
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[-4deg] border-y-2 border-ink bg-crimson py-3 text-white shadow-lg">
        <Row cls="rib-a" />
      </div>
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[3deg] bg-ink py-3 text-white/90">
        <Row dark cls="rib-b" />
      </div>
    </div>
  )
}
