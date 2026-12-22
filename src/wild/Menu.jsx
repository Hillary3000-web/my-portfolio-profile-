'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { GITHUB, LINKEDIN } from '../lib/content'
import { VIEW_KEY } from '../lib/view'

const toClassic = () => { try { localStorage.setItem(VIEW_KEY, 'classic') } catch {} }

const LINKS = [['About', '#about'], ['Stack', '#stack'], ['Work', '#work'], ['Ship', '#ship'], ['Contact', '#contact']]

export default function Menu() {
  const [open, setOpen] = useState(false)
  const overlay = useRef(null)
  const shown = useRef(false)

  useEffect(() => {
    const el = overlay.current
    const at = () => `${window.innerWidth - 56}px 34px`
    const links = el.querySelectorAll('[data-menu-link]')
    if (open) {
      shown.current = true
      window.__lenis?.stop()
      gsap.timeline()
        .set(el, { visibility: 'visible' })
        .fromTo(el, { clipPath: `circle(0% at ${at()})` }, { clipPath: `circle(150% at ${at()})`, duration: 0.8, ease: 'expo.inOut' })
        .fromTo(links, { yPercent: 115, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=0.45')
    } else if (shown.current) {
      window.__lenis?.start()
      gsap.to(el, { clipPath: `circle(0% at ${at()})`, duration: 0.6, ease: 'expo.inOut', onComplete: () => gsap.set(el, { visibility: 'hidden' }) })
    }
    const esc = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    e.stopPropagation()
    setOpen(false)
    setTimeout(() => {
      if (window.__lenis) window.__lenis.scrollTo(href, { duration: 1.4 })
      else document.querySelector(href)?.scrollIntoView()
    }, 350)
  }

  return (
    <>
      <header data-nav className="fixed inset-x-0 top-0 z-[70] px-[4vw] h-[68px] flex items-center justify-between pointer-events-none">
        <a href="#" className="pointer-events-auto font-display font-extrabold text-lg tracking-tight nav-chip">
          HCP<span className="text-[#FF5FA2]">.</span>
        </a>
        <div className="flex items-center gap-2">
        <a href="/classic/" onClick={toClassic}
          className="pointer-events-auto nav-chip hidden sm:inline-flex font-mono text-xs uppercase tracking-widest">
          Classic view
        </a>
        <button onClick={() => setOpen(o => !o)} data-magnetic aria-expanded={open} aria-controls="menu"
          className="pointer-events-auto nav-chip flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
          {open ? 'Close' : 'Menu'}
          <span className="flex flex-col gap-[4px]">
            <span className={`block w-5 h-[2px] bg-current transition-transform duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
            <span className={`block w-5 h-[2px] bg-current transition-transform duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
          </span>
        </button>
        </div>
      </header>

      <nav id="menu" ref={overlay} aria-label="Main" className="fixed inset-0 z-[60] bg-[#FFE066] text-[#14141F] invisible flex flex-col justify-center px-[6vw]">
        <ul className="space-y-1">
          {LINKS.map(([t, h], i) => (
            <li key={t} className="overflow-hidden">
              <a href={h} data-menu-link onClick={e => go(e, h)}
                className="toon-text group flex items-baseline gap-4 font-display font-bold uppercase leading-[1] tracking-tight hover:!text-[#FF5FA2] transition-colors"
                style={{ fontSize: 'clamp(2.6rem, min(9vw, 11vh), 7.5rem)' }}>
                <span className="font-mono text-xs md:text-sm opacity-50">0{i + 1}</span>{t}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest opacity-70">
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="/resume.pdf" download>Resume ↓</a>
          <a href="/classic/" onClick={toClassic}>Classic view →</a>
        </div>
      </nav>
    </>
  )
}
