import { useRef, useState } from 'react'
import { profile } from '../data'
import useReveal from './useReveal'
import Web from './Web'
import Spider from './Spider'
import HangingSpider from './HangingSpider'

export default function Contact() {
  const root = useRef(null)
  useReveal(root)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState('idle') // idle | sending | sent | error
  const send = async (e) => {
    e.preventDefault()
    if (!profile.formKey) {
      const body = `${form.message}\n\n— ${form.name} (${form.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio — ' + form.name)}&body=${encodeURIComponent(body)}`
      return
    }
    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.formKey,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Lohith Krishna — Portfolio',
          name: form.name, email: form.email, message: form.message,
          botcheck: '',
        }),
      })
      const data = await res.json()
      if (data.success) { setState('sent'); setForm({ name: '', email: '', message: '' }) } else setState('error')
    } catch { setState('error') }
  }
  const field = 'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none transition-colors focus:border-crimson'
  const items = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['Phone', profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`],
    ['LinkedIn', 'lohith-krishna-satpuri', profile.linkedin],
    ['GitHub', 'Lohithkrishna35', profile.github],
  ]
  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-ink py-28 text-white md:py-36">
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-[34rem] w-[34rem] text-white/[0.06]">
        <Web className="h-full w-full" strokeWidth={0.5} />
      </div>
      <HangingSpider className="right-[10%] hidden md:flex" length="h-44" color="text-crimson" />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="sec-eyebrow eyebrow mb-5"><Spider /> Contact</p>
        <h2 className="sec-title section-title text-6xl text-white md:text-8xl">
          Let's build <br /> something <span className="text-crimson">real.</span>
        </h2>
        <p className="reveal-item mt-8 max-w-xl text-lg text-white/70">
          I'm looking for AI Engineer, Gen AI Engineer and AI/ML Engineer roles in Hyderabad. If you're hiring or want to talk about a project, I'd love to hear from you.
        </p>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="grid content-start gap-4">
          {items.map(([label, text, href]) => (
            <div key={label} className="reveal-item"><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 px-6 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson hover:bg-crimson">
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/50 group-hover:text-white/80">{label}</span>
                <span className="mt-1 block break-all text-lg font-semibold">{text}</span>
              </span>
              <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
            </a></div>
          ))}
        </div>
        <form onSubmit={send} className="reveal-item space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson">Send a message</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <input required className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required type="email" className={field} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <textarea required rows="5" className={field} placeholder="Let's talk about a role or a project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button type="submit" disabled={state === 'sending'} className="btn-primary w-full justify-center disabled:opacity-60">
            {state === 'sending' ? 'Sending…' : 'Send message →'}
          </button>
          {state === 'sent' && <p className="text-sm font-semibold text-emerald-400">Thanks! Your message reached me. I'll reply soon.</p>}
          {state === 'error' && <p className="text-sm font-semibold text-red-400">Couldn't send right now. Please email me at {profile.email}.</p>}
          {state === 'idle' && <p className="text-xs text-white/40">{profile.formKey ? 'Your message goes straight to my inbox.' : 'Opens your email app with the message ready to send.'}</p>}
        </form>
        </div>
        <footer className="mt-24 flex flex-col justify-between gap-2 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React, Tailwind CSS and GSAP</span>
        </footer>
      </div>
    </section>
  )
}
