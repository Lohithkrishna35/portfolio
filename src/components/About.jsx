import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data'
import Web from './Web'
import Spider from './Spider'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const root = useRef(null)
  const hanger = useRef(null)
  const frame = useRef(null)
  const [photoOk, setPhotoOk] = useState(true)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
      tl.from('.about-web', { y: -260, opacity: 0, duration: 1.4, ease: 'elastic.out(1, 0.55)', stagger: 0.15 })
        .from('.about-eyebrow', { x: -40, opacity: 0, clipPath: 'inset(0 100% 0 0)', duration: 0.7 }, '-=1')
        .from('.about-title', { y: 60, clipPath: 'inset(100% 0 0 0)', duration: 0.9, ease: 'power4.out' }, '-=0.5')
        .from(hanger.current, { y: -800, duration: 1.8, ease: 'elastic.out(1, 0.45)' }, '-=0.9')
        .from('.about-p', { y: 40, opacity: 0, rotationX: -45, transformOrigin: '50% 100%', duration: 0.9, stagger: 0.15, ease: 'back.out(1.4)' }, '-=1.4')
        .from('.about-pill', { scale: 0.5, opacity: 0, y: 20, duration: 0.5, stagger: 0.06, ease: 'back.out(2)' }, '-=0.6')
        .add(() => {
          // Continuous ambient motion starts only after the entrance finishes
          gsap.fromTo(hanger.current, { rotation: -2.5 }, { rotation: 2.5, transformOrigin: 'top center', duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' })
          gsap.to('.about-pill', { y: -4, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: { each: 0.2, from: 'random' } })
        })
      gsap.to('.about-web-l', { rotation: 360, duration: 120, repeat: -1, ease: 'none' })
      gsap.to('.about-web-r', { rotation: -360, duration: 140, repeat: -1, ease: 'none' })
      gsap.to(frame.current, { boxShadow: '0 0 0 10px rgba(200,16,46,0.08), 0 30px 60px -20px rgba(200,16,46,0.45)', duration: 2, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    }, root)
    return () => ctx.revert()
  }, [])

  const initials = profile.short.split(' ').map((w) => w[0]).join('')

  return (
    <section id="about" ref={root} className="relative overflow-hidden border-t border-ink/10 bg-white py-28 md:py-36">
      {/* Background webs hanging from the top corners */}
      <div className="about-web pointer-events-none absolute -left-10 top-0 flex flex-col items-center text-ink/[0.08] mix-blend-multiply">
        <span className="h-16 w-px bg-ink/20" />
        <Web className="about-web-l h-56 w-56" strokeWidth={0.7} />
      </div>
      <div className="about-web pointer-events-none absolute -right-10 top-0 flex flex-col items-center text-ink/[0.08] mix-blend-multiply">
        <span className="h-28 w-px bg-ink/20" />
        <Web className="about-web-r h-64 w-64" strokeWidth={0.7} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-16 px-6 md:grid-cols-[0.9fr_1.1fr]">
        {/* Hanging profile */}
        <div className="flex justify-center md:justify-start">
          <div ref={hanger} className="flex flex-col items-center will-change-transform">
            <span className="h-24 w-px bg-ink/40 md:h-40" />
            <span className="-mt-1 h-2 w-2 rounded-full bg-ink/60" />
            <div ref={frame} className="group relative h-64 w-64 overflow-hidden rounded-full border-[10px] border-crimson bg-ink md:h-80 md:w-80">
              {photoOk ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  onError={() => setPhotoOk(false)}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink to-[#2a0a10] font-display text-7xl text-white transition-transform duration-700 group-hover:scale-105">
                  {initials}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="about-eyebrow eyebrow mb-5"><Spider /> Behind the code</p>
          <h2 className="about-title section-title mb-8 text-5xl md:text-7xl">
            Satpuri <br /> Lohith <span className="text-crimson">Krishna.</span>
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink/75" style={{ perspective: '1000px' }}>
            {profile.about.map((p) => (
              <p key={p} className="about-p">{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {profile.stack.map((s) => (
              <span key={s} className="about-pill inline-block"><span className="pill inline-block">{s}</span></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
