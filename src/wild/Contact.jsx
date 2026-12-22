'use client'

import { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from '../lib/content'

const field =
  'w-full bg-white border-[3px] border-[#14141F] rounded-2xl shadow-[4px_4px_0_#14141F] text-[#14141F] text-base px-4 py-3 focus:outline-none focus:bg-[#FFE066] transition-colors placeholder:text-[#14141F]/40 font-sans'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const set = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const send = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const r = await fetch(`https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(r.ok ? 'ok' : 'err')
    } catch {
      setStatus('err')
    }
  }

  return (
    <section id="contact" data-bg="accent" className="relative px-[4vw] pt-[16vh] pb-[12vh] overflow-hidden">
      <p data-scramble className="font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] opacity-70 mb-8">05 — Contact</p>

      <h2 data-contact-title className="toon-text font-display font-bold uppercase leading-[0.9] tracking-tight whitespace-nowrap" style={{ fontSize: 'clamp(2.6rem, 13vw, 14rem)' }}>
        Let&apos;s<br />work<br />together.
      </h2>

      <a href={`mailto:${EMAIL}`} data-magnetic
        className="inline-flex mt-10 items-center gap-3 rounded-full bg-[#FFE066] text-[#14141F] toon-box !shadow-[6px_6px_0_#14141F] px-6 md:px-9 py-4 md:py-6 font-display font-bold text-base sm:text-lg md:text-4xl hover:bg-white transition-colors duration-200">
        {EMAIL} <span aria-hidden="true">↗</span>
      </a>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mt-[10vh]">
        <div data-up>
          <p className="font-sans text-lg leading-relaxed mb-8 max-w-md">
            Open to backend contracts, cloud internships and remote roles. I respond within 24 hours.
          </p>
          {[
            ['GitHub', 'Hillary3000-web', GITHUB],
            ['LinkedIn', 'chukwuma-hillary', LINKEDIN],
            ['Resume', 'Download PDF', '/resume.pdf'],
          ].map(([k, v, href]) => (
            <a key={k} href={href} target={href.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer"
              className="group flex items-center justify-between border-b-[3px] border-[#14141F]/25 py-4">
              <span className="font-mono text-xs uppercase tracking-widest opacity-80">{k}</span>
              <span className="font-sans font-medium group-hover:translate-x-[-6px] transition-transform duration-200">{v} →</span>
            </a>
          ))}
        </div>

        <div data-up>
          {status === 'ok' ? (
            <div className="py-12">
              <p className="font-display font-bold text-4xl mb-3">Sent.</p>
              <p className="font-sans opacity-80">I&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={send} className="space-y-7">
              {[
                { name: 'name', label: 'Your name', type: 'text', ph: 'John Doe' },
                { name: 'email', label: 'Email', type: 'email', ph: 'you@company.com' },
              ].map(f => (
                <label key={f.name} className="block">
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-80 block mb-2">{f.label}</span>
                  <input type={f.type} name={f.name} required value={form[f.name]} onChange={set} className={field} placeholder={f.ph} />
                </label>
              ))}
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-80 block mb-2">Message</span>
                <textarea name="message" required rows={4} value={form.message} onChange={set} className={`${field} resize-none`} placeholder="What are you working on?" />
              </label>
              {status === 'err' && (
                <p className="font-mono text-xs">Something went wrong. Email me directly at {EMAIL}</p>
              )}
              <button type="submit" data-magnetic disabled={status === 'sending'}
                className="w-full rounded-full bg-[#FFE066] text-[#14141F] toon-box !shadow-[5px_5px_0_#14141F] font-display font-bold py-4 text-lg tracking-wide hover:bg-white transition-colors duration-200 disabled:opacity-50">
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
