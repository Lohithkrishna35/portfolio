import { useRef } from 'react'
import { projects } from '../data'
import useReveal from './useReveal'
import SectionHead from './SectionHead'
import HangingSpider from './HangingSpider'

function Card({ p, big }) {
  return (
    <div className="reveal-item h-full"><article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-crimson/40 hover:shadow-[0_30px_60px_-30px_rgba(14,14,16,0.35)] ${big ? 'md:p-10' : ''}`}>
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-crimson transition-transform duration-500 group-hover:scale-x-100" />
      <div className="mb-4 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.2em]">
        <span className="text-crimson">{p.kind}</span>
        <span className="text-ash">{p.year}</span>
      </div>
      <h3 className={`font-display uppercase leading-tight ${big ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{p.title}</h3>
      <p className="mt-4 text-ink/75">{p.summary}</p>
      <ul className="mt-6 space-y-2 text-sm text-ink/80">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="text-crimson">▸</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
        {p.tech.map((t) => (
          <span key={t} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink/80">{t}</span>
        ))}
        {p.link && (
          <a href={p.link} target="_blank" rel="noreferrer" className="ml-auto text-sm font-semibold text-crimson underline-offset-4 hover:underline">
            View code →
          </a>
        )}
      </div>
    </article></div>
  )
}

export default function Projects() {
  const root = useRef(null)
  useReveal(root)
  const featured = projects.filter((p) => p.feature)
  const rest = projects.filter((p) => !p.feature)
  return (
    <section id="projects" ref={root} className="relative overflow-hidden border-t border-ink/10 bg-white py-28 md:py-36">
      <HangingSpider className="right-[8%]" length="h-40 md:h-56" color="text-crimson" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Selected work" title="Things I've" accent="built" />
        <div className="grid gap-6 md:grid-cols-2" style={{ perspective: '1000px' }}>
          {featured.map((p) => <Card key={p.title} p={p} big />)}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3" style={{ perspective: '1000px' }}>
          {rest.map((p) => <Card key={p.title} p={p} />)}
        </div>
        <p className="mt-10 text-sm text-ash">Company projects are described at a summary level to respect client confidentiality.</p>
      </div>
    </section>
  )
}
