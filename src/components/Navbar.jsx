import { useEffect, useState } from 'react'
import { profile } from '../data'

const links = [
  ['About', '#about'],
  ['Work', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-paper/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md' : ''}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg tracking-tight">
          LK<span className="text-crimson">.</span>
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="relative text-ink/70 transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-crimson after:transition-all hover:after:w-full">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-4 py-2 text-white transition-colors hover:bg-crimson">Resume</a>
          </li>
        </ul>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
          <span className={`mt-2 block h-0.5 w-6 bg-ink transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
        </button>
      </nav>
      {open && (
        <ul className="space-y-1 border-t border-ink/10 bg-paper px-6 pb-6 pt-3 md:hidden">
          {[...links, ['Resume', profile.resume]].map(([label, href]) => (
            <li key={label}>
              <a href={href} onClick={() => setOpen(false)} className="block py-2 text-lg font-semibold">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
