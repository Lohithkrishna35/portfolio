import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile, stats } from '../data'
import Web from './Web'

// Silhouette mask so the "web suit" only covers the person, not the background
const silhouette = {
  WebkitMaskImage: 'url(portrait-cutout.webp)', maskImage: 'url(portrait-cutout.webp)',
  WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center', maskPosition: 'center',
}

// The dark red "web suit" drawn over the cut-out photo
function NetContent() {
  return (
    <div className="absolute inset-0" style={silhouette}>
      <img src="portrait-cutout.webp" alt="" aria-hidden="true" draggable="false" className="absolute inset-0 h-full w-full object-contain grayscale contrast-150 brightness-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#8a0a1f]/85 via-crimson/70 to-[#1b0308]/90 mix-blend-multiply" />
      <Web className="absolute left-[-33%] top-[-20%] h-[90%] w-[170%] text-white/45" strokeWidth={0.4} />
    </div>
  )
}

// Triangular shards (as clip-path polygons) used when the web "breaks"
function makeShards(cols = 4, rows = 5) {
  const pts = []
  for (let r = 0; r <= rows; r++) {
    pts.push([])
    for (let c = 0; c <= cols; c++) {
      const edge = r === 0 || r === rows || c === 0 || c === cols
      const jx = edge ? 0 : (Math.random() - 0.5) * (60 / cols)
      const jy = edge ? 0 : (Math.random() - 0.5) * (60 / rows)
      pts[r].push([(c / cols) * 100 + jx, (r / rows) * 100 + jy])
    }
  }
  const tris = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const [a, b2, d, e] = [pts[r][c], pts[r][c + 1], pts[r + 1][c], pts[r + 1][c + 1]]
      tris.push([a, b2, e], [a, e, d])
    }
  return tris.map((t) => ({
    poly: `polygon(${t.map(([x, y]) => `${x}% ${y}%`).join(',')})`,
    cx: (t[0][0] + t[1][0] + t[2][0]) / 3,
    cy: (t[0][1] + t[1][1] + t[2][1]) / 3,
  }))
}

// Hero: name on the left, cut-out portrait on the right wearing a "web suit".
// Hover: a glowing lens burns through the web. Click / tap: the web shatters and falls away.
export default function Hero() {
  const root = useRef(null)
  const stage = useRef(null)
  const net = useRef(null)
  const ring = useRef(null)
  const shardBox = useRef(null)
  const [shards] = useState(() => makeShards())
  const [broken, setBroken] = useState(false)
  const busy = useRef(false)
  const brokenRef = useRef(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.hero-web', { y: -300, opacity: 0, duration: 1.6, ease: 'elastic.out(1, 0.6)', stagger: 0.15 })
        .from('.hero-eyebrow', { x: -40, opacity: 0, duration: 0.8 }, '-=1.2')
        .from('.hero-line', { yPercent: 110, duration: 1.1, stagger: 0.12 }, '-=0.9')
        .from('.hero-portrait', { y: 80, opacity: 0, scale: 0.94, duration: 1.2 }, '-=1')
        .from('.hero-sub', { y: 24, opacity: 0, duration: 0.8 }, '-=0.8')
        .from('.hero-cta > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.5')
        .from('.hero-hint', { opacity: 0, duration: 0.6 }, '-=0.2')
        .from('.hero-stat', { y: 30, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.4')
        // Intro demo: the lens sweeps across the face once so visitors learn the trick
        .fromTo(net.current, { '--x': '20%', '--y': '22%', '--r': '0px' }, { '--r': '80px', duration: 0.5, ease: 'power2.out' })
        .to(net.current, { '--x': '78%', duration: 1.3, ease: 'sine.inOut' })
        .to(net.current, { '--r': '0px', duration: 0.5, ease: 'power2.in' })
      gsap.to('.hero-web-a', { rotation: 360, duration: 200, repeat: -1, ease: 'none' })
      gsap.to('.hero-web-b', { rotation: -360, duration: 160, repeat: -1, ease: 'none' })
      gsap.to('.hero-hint-dot', { scale: 1.8, opacity: 0, duration: 1.4, repeat: -1, ease: 'sine.out' })
    }, root)

    const el = stage.current
    const move = (e) => {
      if (busy.current || brokenRef.current) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      gsap.to(net.current, { '--x': `${x}px`, '--y': `${y}px`, '--r': '105px', duration: 0.45, ease: 'power3.out' })
      gsap.to(ring.current, { x, y, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' })
    }
    const leave = () => {
      gsap.to(net.current, { '--r': '0px', duration: 0.6, ease: 'power3.inOut' })
      gsap.to(ring.current, { scale: 0.2, opacity: 0, duration: 0.5 })
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      ctx.revert()
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [])

  // Shatter the web into falling shards, or weave it back together
  const toggle = () => {
    if (busy.current) return
    busy.current = true
    const pieces = shardBox.current.children
    gsap.set(ring.current, { opacity: 0, scale: 0.2 })
    if (!broken) {
      gsap.set(net.current, { '--r': '0px' })
      gsap.set(shardBox.current, { display: 'block' })
      gsap.set(net.current, { opacity: 0 })
      gsap.timeline({ onComplete: () => { busy.current = false; brokenRef.current = true; setBroken(true) } })
        .fromTo(stage.current, { x: -6 }, { x: 0, duration: 0.35, ease: 'elastic.out(1, 0.3)' })
        .to(pieces, {
          x: (i) => (shards[i].cx - 50) * (4 + Math.random() * 4),
          y: (i) => 120 + shards[i].cy * 4 + Math.random() * 200,
          rotation: () => (Math.random() - 0.5) * 220,
          opacity: 0, duration: 1.3, ease: 'power2.in',
          stagger: { each: 0.02, from: 'center' },
        }, 0)
    } else {
      gsap.timeline({ onComplete: () => { busy.current = false; brokenRef.current = false; setBroken(false); gsap.set(net.current, { opacity: 1 }); gsap.set(shardBox.current, { display: 'none' }) } })
        .to(pieces, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: { each: 0.02, from: 'edges' } })
    }
  }

  return (
    <section id="top" ref={root} className="relative overflow-hidden pt-28 md:pt-24">
      <div className="hero-web pointer-events-none absolute -left-24 -top-24 h-80 w-80 text-ink/[0.09]">
        <Web className="hero-web-a h-full w-full" strokeWidth={0.6} />
      </div>
      <div className="hero-web pointer-events-none absolute -right-16 bottom-24 h-72 w-72 text-ink/[0.08]">
        <Web className="hero-web-b h-full w-full" strokeWidth={0.6} />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-10 px-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="hero-eyebrow eyebrow mb-6"><span className="h-px w-10 bg-crimson" /> Your friendly AI engineer · {profile.location}</p>
          <h1 className="section-title text-[17vw] [text-shadow:5px_5px_0_#c8102e] md:text-[7vw] lg:text-[6.4rem]">
            <span className="block overflow-hidden pb-2"><span className="hero-line block">Lohith</span></span>
            <span className="block overflow-hidden pb-2"><span className="hero-line block">Krishna.</span></span>
          </h1>
          <p className="hero-sub mt-6 max-w-lg text-lg text-ash md:text-xl">
            I build <span className="font-semibold text-ink">AI agents, voice assistants and vision systems</span> that do real work, with checks so people can trust what they say.
          </p>
          <div className="hero-cta mt-9 flex flex-wrap gap-4">
            <span className="inline-block"><a href="#projects" className="btn-primary">Explore projects <span aria-hidden>→</span></a></span>
            <span className="inline-block"><a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">↓ Resume.pdf</a></span>
          </div>
        </div>

        {/* Cut-out portrait with web-net reveal (like a mask: hover to see the real photo) */}
        <div className="hero-portrait relative mx-auto w-full max-w-md self-end md:translate-x-6">
          <div className="pointer-events-none absolute inset-x-6 bottom-0 top-[12%] rounded-t-full bg-gradient-to-b from-crimson/15 via-crimson/5 to-transparent" />
          <div ref={stage} onClick={toggle} className="relative aspect-[720/843] cursor-crosshair select-none" style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}>
            <img src="portrait-cutout.webp" alt={profile.name} draggable="false" className="absolute inset-0 h-full w-full object-contain [filter:drop-shadow(-12px_6px_0_#c8102e)_drop-shadow(0_30px_40px_rgba(14,14,16,0.25))]" />
            {/* Web suit with a lens-shaped hole that follows the cursor */}
            <div
              ref={net}
              className="absolute inset-0"
              style={{
                '--x': '50%', '--y': '30%', '--r': '0px',
                WebkitMaskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y), transparent 96%, black 100%)',
                maskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y), transparent 96%, black 100%)',
              }}
            >
              <NetContent />
            </div>
            {/* Shards used for the break animation (hidden until clicked) */}
            <div ref={shardBox} className="pointer-events-none absolute inset-0 hidden">
              {shards.map((sh, i) => (
                <div key={i} className="absolute inset-0" style={{ clipPath: sh.poly, WebkitClipPath: sh.poly }}>
                  <NetContent />
                </div>
              ))}
            </div>
            {/* Glowing lens ring */}
            <div ref={ring} className="pointer-events-none absolute left-0 top-0 h-[210px] w-[210px] rounded-full border-2 border-crimson/80 opacity-0 shadow-[0_0_25px_rgba(200,16,46,0.6),inset_0_0_25px_rgba(200,16,46,0.35)]" style={{ marginLeft: -105, marginTop: -105, transform: 'none' }} />
          </div>
          <div className="hero-hint mt-4 flex justify-center">
            <button onClick={toggle} className="rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink backdrop-blur transition-colors hover:border-crimson hover:bg-crimson hover:text-white">
              {broken ? '↺ Weave the web back' : '✦ Break the web'}
            </button>
          </div>
          <p className="hero-hint absolute -top-8 right-0 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-ash md:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="hero-hint-dot absolute inset-0 rounded-full bg-crimson" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-crimson" />
            </span>
            Hover to reveal · click to break
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 border-t border-ink/10 pt-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <div className="font-display text-4xl text-crimson">{s.value}</div>
              <p className="mt-1 text-sm text-ash">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
