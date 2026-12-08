import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Spider from './Spider'

gsap.registerPlugin(ScrollTrigger)

// A small spider that drops on a thread when the section scrolls into view, then bobs gently.
export default function HangingSpider({ className = '', length = 'h-32', color = 'text-ink' }) {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        yPercent: -100, duration: 1.6, ease: 'elastic.out(1, 0.5)',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        onComplete: () => gsap.to(ref.current, { y: 10, rotation: 4, transformOrigin: 'top center', duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref} className={`pointer-events-none absolute top-0 z-0 flex flex-col items-center ${className}`} aria-hidden="true">
      <span className={`${length} w-px bg-current opacity-30 ${color}`} />
      <Spider className={`h-7 w-7 ${color}`} />
    </div>
  )
}
