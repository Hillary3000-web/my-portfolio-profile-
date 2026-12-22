'use client'

import { useEffect, useState } from 'react'
import { VIEW_KEY } from '../lib/view'

// The front door: two halves, each styled like the version it opens.
const VIEWS = {
  classic: { name: 'Classic', href: '/classic/' },
  motion: { name: 'Motion', href: '/motion/' },
}

export default function Chooser() {
  const [last, setLast] = useState(null)
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    try {
      const v = localStorage.getItem(VIEW_KEY)
      if (VIEWS[v]) setLast(v)
    } catch {}
    setCalm(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const remember = v => {
    try { localStorage.setItem(VIEW_KEY, v) } catch {}
  }

  return (
    <main className="chooser">
      <header className="chooser-head">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] opacity-60">Portfolio · Port Harcourt, NG</p>
        <h1 className="font-display font-extrabold tracking-tight leading-[0.95] mt-3" style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3.6rem)' }}>
          Hillary Chukwuma Prince
        </h1>
        <p className="mt-3 text-sm md:text-base opacity-75">Backend engineer. Pick how you want to see my work.</p>
      </header>

      <a href={VIEWS.classic.href} onClick={() => remember('classic')} className="half half-classic group" aria-label="Open the classic portfolio">
        <div className="half-inner">
          <span className="block font-mono text-[11px] uppercase tracking-[0.25em] text-[#12716A]">01 · Classic</span>
          <h2 className="font-display font-extrabold tracking-tight leading-[0.9] mt-4 text-[#111110]">Calm and<br />clear</h2>
          <p className="mt-5 max-w-[30ch] text-[#78766F]">Quick to read, easy on any phone or connection. The straight facts: projects, stack and how I ship.</p>
          <span className="cta-classic">
            Open classic <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
          {(last === 'classic' || (calm && last !== 'motion')) && (
            <span className="pill-classic">{last === 'classic' ? 'Your last pick' : 'Suits your reduced-motion setting'}</span>
          )}
        </div>
      </a>

      <a href={VIEWS.motion.href} onClick={() => remember('motion')} className="half half-motion group" aria-label="Open the motion portfolio">
        <span aria-hidden className="blob blob-a" />
        <span aria-hidden className="blob blob-b" />
        <div className="half-inner">
          <span className="block font-mono text-[11px] uppercase tracking-[0.25em] text-[#14141F]">02 · Motion</span>
          <h2 className="font-toon toon-title leading-[0.9] mt-4">Loud and<br />moving</h2>
          <p className="mt-5 max-w-[30ch] text-[#14141F]/80">Every section animates as you scroll. Same work, more fun. Best on a laptop.</p>
          <span className="cta-motion">
            Open motion <span aria-hidden className="inline-block transition-transform duration-300 group-hover:rotate-12">✦</span>
          </span>
          {last === 'motion' && <span className="pill-motion">Your last pick</span>}
        </div>
      </a>

      <footer className="chooser-foot font-mono text-[11px] uppercase tracking-widest">
        <span>You can switch anytime from either version</span>
        <a href="/resume.pdf" download className="underline underline-offset-4">Resume ↓</a>
      </footer>
    </main>
  )
}
