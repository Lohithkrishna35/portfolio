import { useRef } from 'react'
import { experience } from '../data'
import useReveal from './useReveal'
import SectionHead from './SectionHead'

export default function Experience() {
  const root = useRef(null)
  useReveal(root)
  return (
    <section id="experience" ref={root} className="border-t border-ink/10 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Experience" title="Where I've" accent="worked" />
        <ol className="relative border-l border-ink/15" style={{ perspective: '1000px' }}>
          {experience.map((job) => (
            <li key={job.org} className="reveal-item group relative mb-14 pl-8 last:mb-0 md:pl-12">
              <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-crimson bg-paper transition-colors group-hover:bg-crimson" />
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                <h3 className="text-2xl font-bold">
                  {job.role} <span className="text-crimson">@ {job.org}</span>
                </h3>
                <span className="text-sm font-semibold uppercase tracking-wider text-ash">{job.dates}</span>
              </div>
              <p className="mb-4 text-sm text-ash">{job.place}</p>
              <ul className="space-y-2.5 text-ink/75">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
