import { useRef } from 'react'
import { skills, education, certifications } from '../data'
import useReveal from './useReveal'
import SectionHead from './SectionHead'
import HangingSpider from './HangingSpider'

export default function Skills() {
  const root = useRef(null)
  useReveal(root)
  return (
    <section id="skills" ref={root} className="relative overflow-hidden border-t border-ink/10 py-28 md:py-36">
      <HangingSpider className="left-[6%] hidden md:flex" length="h-24" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Toolkit" title="Skills &" accent="education" />
        <div className="grid gap-10 md:grid-cols-2" style={{ perspective: '1000px' }}>
          {skills.map((g) => (
            <div key={g.group} className="reveal-item">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-ash">{g.group}</h3>
              <div className="flex flex-wrap gap-2.5">
                {g.items.map((s) => <span key={s} className="pill">{s}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="reveal-item rounded-3xl bg-ink p-8 text-white md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson">Education</p>
            <h3 className="mt-4 font-display text-2xl uppercase leading-tight">{education.school}</h3>
            <p className="mt-3 text-white/75">{education.degree}</p>
            <p className="mt-6 flex justify-between text-sm text-white/60"><span>{education.dates}</span><span>{education.grade}</span></p>
          </div>
          <div className="reveal-item rounded-3xl border border-ink/10 bg-white p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson">Certifications & activities</p>
            <ul className="mt-5 space-y-4">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3 text-ink/80"><span className="text-crimson">✦</span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
