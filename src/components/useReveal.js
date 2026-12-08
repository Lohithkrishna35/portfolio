import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Shared section entrance: eyebrow slides in, title rises with a clip-path, items stagger up.
export default function useReveal(root, itemSelector = '.reveal-item') {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } })
      tl.from('.sec-eyebrow', { x: -40, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from('.sec-title', { y: 60, clipPath: 'inset(100% 0 0 0)', duration: 0.9, ease: 'power4.out' }, '-=0.4')
      gsap.utils.toArray(itemSelector).forEach((el) => {
        gsap.from(el, {
          y: 50, opacity: 0, rotationX: -20, transformOrigin: '50% 100%', duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [root, itemSelector])
}
