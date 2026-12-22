'use client'

/*
  The animation engine for the whole page.
  Sections only carry data-* attributes; everything that moves is set up here.
  GSAP (ScrollTrigger, SplitText, ScrambleText, MotionPath) + Lenis smooth scroll.
  Reduced-motion users get the plain, readable page.
*/
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import Lenis from 'lenis'
import { SWAP_WORDS } from '../lib/content'

const THEMES = {
  canvas: { '--bg': '#8ED1FC', '--fg': '#14141F', '--line': 'rgba(20,20,31,0.35)', '--hi': '#FF5FA2' },
  night: { '--bg': '#FFE066', '--fg': '#14141F', '--line': 'rgba(20,20,31,0.35)', '--hi': '#FF5FA2' },
  accent: { '--bg': '#FF7AB6', '--fg': '#14141F', '--line': 'rgba(20,20,31,0.35)', '--hi': '#FFE066' },
}

const BOOT = [
  ['$', 'git push origin main'],
  ['✓', 'audit: 0 vulnerabilities'],
  ['✓', 'build: static export'],
  ['✓', 'deployed → hillaryprince.com'],
]

const q = (s, r = document) => r.querySelector(s)
const qa = (s, r = document) => gsap.utils.toArray(s, r)
const rand = gsap.utils.random

export default function Engine() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, MotionPathPlugin)
    ScrollTrigger.config({ ignoreMobileResize: true })
    const root = document.documentElement
    const loader = q('[data-loader]')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      loader?.remove()
      return
    }
    root.classList.add('motion')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const small = window.innerWidth < 768

    /* ---------------- smooth scroll (touch keeps native scrolling: fastest on phones) */
    const lenis = new Lenis({ lerp: 0.12 })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    window.scrollTo(0, 0)
    lenis.stop()

    const onAnchor = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      e.preventDefault()
      lenis.scrollTo(id === '#' ? 0 : id, { duration: 1.3 })
    }
    document.addEventListener('click', onAnchor)

    /* ---------------- one shared pointer for mouse and finger */
    const ptr = { x: -9999, y: -9999 }
    let repel = () => {}
    const onPtr = (e) => {
      const t = e.touches ? e.touches[0] : e
      if (!t) return
      ptr.x = t.clientX
      ptr.y = t.clientY
      repel()
    }
    const offPtr = () => { ptr.x = ptr.y = -9999; repel() }
    window.addEventListener('pointermove', onPtr, { passive: true })
    window.addEventListener('touchstart', onPtr, { passive: true })
    window.addEventListener('touchmove', onPtr, { passive: true })
    window.addEventListener('touchend', offPtr)
    document.documentElement.addEventListener('mouseleave', offPtr)

    const cleanups = []
    const tickers = []
    let vel = 0

    const ctx = gsap.context(() => {
      /* =============================================================== HERO */
      const hero = q('[data-hero]')
      const name = q('[data-hero-name]')
      const split = SplitText.create(name, { type: 'chars' })
      const chars = split.chars
      const photo = q('[data-hero-photo]')
      const photoImg = q('img', photo)
      const fades = qa('[data-hero-fade]')
      const clouds = qa('[data-cloud]')
      // Desktop: a tall frame on the right. Narrow screens: a wide frame filling the space above the text.
      const box = () => {
        if (window.innerWidth >= 768) return [12, 4, 10, 62]
        const H = hero.offsetHeight
        const textTop = q('[data-hero-out]', hero).getBoundingClientRect().top - hero.getBoundingClientRect().top
        const top = (84 / H) * 100
        const bottom = Math.min(75, Math.max(25, ((H - textTop + 16) / H) * 100))
        return [top, 4, bottom, 4]
      }
      const frame = () => { const [t, r, b, l] = box(); return `inset(${t}% ${r}% ${b}% ${l}% round 24px)` }
      const closed = () => { const [t, r, b, l] = box(); const m = (t + 100 - b) / 2; return `inset(${m}% ${r}% ${100 - m}% ${l}% round 24px)` }

      gsap.set(photo, { clipPath: closed() })
      // on desktop the frame sits on the right, so slide the photo right to put the face inside it
      gsap.set(photoImg, { xPercent: window.innerWidth >= 768 ? 29 : 0 })
      gsap.set(chars, { yPercent: 115, rotationX: -85, opacity: 0, transformPerspective: 700, transformOrigin: '50% 100%' })
      gsap.set(fades, { autoAlpha: 0, y: 30 })
      gsap.set('[data-nav]', { autoAlpha: 0, y: -16 })

      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
      if (loader) {
        loader.style.animation = 'none'
        intro
          .from(qa('[data-boot-line]', loader), { autoAlpha: 0, x: -14, duration: 0.25, stagger: 0.16, ease: 'power2.out' })
          .to(q('[data-boot-bar]', loader), { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 0)
          .to(q('[data-boot]', loader), { autoAlpha: 0, y: -24, duration: 0.3, ease: 'power2.in' }, '+=0.1')
          .to(qa('[data-panel]', loader), { yPercent: -100, duration: 0.8, stagger: 0.05, ease: 'expo.inOut' }, '-=0.05')
          .set(loader, { display: 'none' })
      }
      intro
        .to(photo, { clipPath: frame(), duration: 1.2, ease: 'expo.inOut' }, loader ? '-=0.7' : 0)
        .from(photoImg, { scale: 1.5, duration: 1.6 }, '<')
        .to(chars, { yPercent: 0, rotationX: 0, opacity: 1, duration: 1.1, stagger: 0.05, ease: 'elastic.out(1, 0.55)' }, '<0.3')
        .call(() => lenis.start(), null, '<0.2')
        .to(fades, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07 }, '<')
        .to('[data-nav]', { autoAlpha: 1, y: 0, duration: 0.8 }, '<')
        .call(() => cacheChars())

      /* hero exit: pinned while the photo opens to full screen and the name breaks apart */
      const lines = Array.from(name.children)
      gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: '+=110%', pin: true, scrub: 0.35, anticipatePin: 1 } })
        .to(photo, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 }, 0)
        .to(q('[data-hero-shade]'), { opacity: 0.5, duration: 1 }, 0)
        .to(photoImg, { xPercent: 0, ease: 'power2.inOut', duration: 1 }, 0)
        .to(clouds, { x: (i) => (i % 2 ? 1 : -1) * window.innerWidth * 0.7, scale: 1.6, duration: 1, ease: 'power2.in' }, 0)
        .to(chars, { xPercent: () => rand(-140, 140), rotation: () => rand(-80, 80), scale: () => rand(0.4, 1.9), duration: 1, ease: 'power2.in', stagger: { each: 0.012, from: 'random' } }, 0.1)
        .to(lines, { y: (i) => (i ? 1 : -1) * window.innerHeight * 0.3, duration: 1, ease: 'power2.in' }, 0.1)
        .to(name, { opacity: 0, duration: 0.3 }, 0.85)
        .to('[data-hero-out]', { autoAlpha: 0, y: -50, stagger: 0.05, duration: 0.4 }, 0)
        .to('[data-sun]', { yPercent: -160, rotate: 200, duration: 1, ease: 'power2.in' }, 0)

      /* the name dodges your cursor or finger */
      let centers = []
      const cacheChars = () => {
        if (window.scrollY > 5) return
        centers = chars.map((c) => {
          const r = c.getBoundingClientRect()
          return [r.left + r.width / 2, r.top + r.height / 2 + window.scrollY]
        })
      }
      const R = fine ? 210 : 160
      const cx = chars.map((c) => gsap.quickTo(c, 'x', { duration: 0.55, ease: 'power3' }))
      const cy = chars.map((c) => gsap.quickTo(c, 'y', { duration: 0.55, ease: 'power3' }))
      repel = () => {
        if (!centers.length) return
        const on = window.scrollY < 30
        centers.forEach(([x, yDoc], i) => {
          const dx = x - ptr.x, dy = yDoc - window.scrollY - ptr.y
          const d = Math.hypot(dx, dy) || 1
          const f = on && d < R ? Math.pow(1 - d / R, 2) * 80 : 0
          cx[i]((dx / d) * f)
          cy[i]((dy / d) * f)
        })
      }
      ScrollTrigger.addEventListener('refresh', cacheChars)
      cleanups.push(() => ScrollTrigger.removeEventListener('refresh', cacheChars))

      /* rotating word: "I build APIs / backends / pipelines" */
      const swap = q('[data-swap] > span')
      if (swap) {
        let wi = 0
        const id = setInterval(() => {
          wi = (wi + 1) % SWAP_WORDS.length
          gsap.timeline()
            .to(swap, { yPercent: -110, duration: 0.3, ease: 'power3.in' })
            .call(() => { swap.textContent = SWAP_WORDS[wi] })
            .fromTo(swap, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'expo.out' })
        }, 2200)
        cleanups.push(() => clearInterval(id))
      }

      /* cartoon sky: clouds bob and drift, the sun spins */
      clouds.forEach((c) => {
        const inner = c.firstElementChild
        gsap.from(c, { scale: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)', delay: (loader ? 2.2 : 0) + rand(0, 0.6) })
        gsap.to(inner, { x: rand(40, 110) * (Math.random() > 0.5 ? 1 : -1), y: rand(-14, 14), duration: rand(4, 7), ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })
      gsap.to('[data-sun-rays]', { rotate: 360, duration: 18, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      gsap.from('[data-sun]', { scale: 0, rotate: -180, duration: 1.4, ease: 'elastic.out(1, 0.5)', delay: loader ? 2 : 0 })

      /* =============================================================== STACK: a 3D drum spun by scroll */
      const drum = q('[data-drum]')
      if (drum) {
        const items = qa('.drum-item', drum)
        const N = items.length, step = 360 / N
        const counter = q('[data-drum-count]')
        const state = { rot: 0 }
        let r = 0, front = -1
        const render = () => {
          drum.style.transform = `translateZ(${-r}px) rotateX(${-state.rot}deg)`
          items.forEach((it, i) => {
            const e = (((i * step - state.rot) % 360) + 540) % 360 - 180
            const c = Math.cos((e * Math.PI) / 180)
            it.style.opacity = c > 0 ? Math.pow(c, 2.4).toFixed(3) : '0'
          })
          const f = ((Math.round(state.rot / step) % N) + N) % N
          if (f !== front) {
            items[front]?.classList.remove('is-front')
            items[f].classList.add('is-front')
            front = f
            if (counter) counter.textContent = String(f + 1).padStart(2, '0')
          }
        }
        const layout = () => {
          const h = items[0].offsetHeight
          r = h / 2 / Math.tan(Math.PI / N)
          drum.style.height = `${h}px`
          items.forEach((it, i) => { it.style.transform = `rotateX(${i * step}deg) translateZ(${r}px)` })
          render()
        }
        layout()
        ScrollTrigger.addEventListener('refreshInit', layout)
        cleanups.push(() => ScrollTrigger.removeEventListener('refreshInit', layout))
        gsap.to(state, {
          rot: (N - 1) * step, ease: 'none', onUpdate: render,
          scrollTrigger: { trigger: q('[data-stack]'), start: 'top top', end: () => `+=${N * (small ? 70 : 90)}`, pin: true, scrub: 0.4, anticipatePin: 1 },
        })
      }

      /* =============================================================== WORK: horizontal, cards swing in 3D */
      const wpin = q('[data-work-pin]'), track = q('[data-work-track]')
      if (wpin && track) {
        // make every project fit its card: shrink the description a little until nothing is cut off
        const fitCards = () => qa('[data-work-body]', track).forEach((body) => {
          const d = q('[data-work-desc]', body)
          d.style.fontSize = ''
          let fs = parseFloat(getComputedStyle(d).fontSize)
          while (body.scrollHeight > body.clientHeight + 1 && fs > 10.5) { fs -= 0.5; d.style.fontSize = `${fs}px` }
        })
        fitCards()
        ScrollTrigger.addEventListener('refreshInit', fitCards)
        cleanups.push(() => ScrollTrigger.removeEventListener('refreshInit', fitCards))
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth)
        const bar = q('[data-work-bar]')
        const h = gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            trigger: wpin, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.4, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
          },
        })
        qa('[data-work-card]', track).forEach((card) => {
          const st = { trigger: card, containerAnimation: h, start: 'left right', end: 'right left', scrub: true }
          gsap.timeline({ scrollTrigger: st })
            .fromTo(card, { rotationY: -34, scale: 0.8, transformPerspective: 1600 }, { rotationY: 0, scale: 1, ease: 'power2.out', duration: 1 })
            .to(card, { rotationY: 34, scale: 0.8, ease: 'power2.in', duration: 1 })
          const img = q('[data-work-img]', card)
          if (img) gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { ...st } })
        })
      }

      /* =============================================================== BANDS: crossed tapes, speed follows scroll */
      const loops = qa('[data-band-track]').map((t) => {
        const d = Number(t.dataset.dir)
        return gsap.fromTo(t, { xPercent: d > 0 ? 0 : -50 }, { xPercent: d > 0 ? -50 : 0, duration: 24, ease: 'none', repeat: -1 })
      })
      tickers.push(() => {
        const s = (1 + Math.min(Math.abs(vel) * 0.3, 10)) * (vel < -0.4 ? -1 : 1)
        loops.forEach((l) => l.timeScale(s))
      })
      qa('[data-band]').forEach((b, i) => {
        gsap.fromTo(b, { rotation: i ? 9 : -10 }, { rotation: i ? -3 : 3, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4 } })
      })

      /* =============================================================== ABOUT */
      qa('[data-read]').forEach((el) => {
        const s = SplitText.create(el, { type: 'words' })
        gsap.fromTo(s.words, { opacity: 0.1, yPercent: 35 }, { opacity: 1, yPercent: 0, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: 0.3 } })
      })
      qa('[data-count]').forEach((el) => {
        const to = +el.dataset.count, from = +el.dataset.from, suf = el.dataset.suffix
        const o = { v: from }
        el.textContent = from + suf
        gsap.to(o, { v: to, duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
      })

      /* =============================================================== SHIP: the pipeline draws itself, packets flow */
      qa('[data-ship]').forEach((svg) => {
        if (!svg.getBoundingClientRect().width) return // the other layout is hidden
        const path = q('[data-ship-path]', svg)
        const len = path.getTotalLength()
        const draws = qa('[data-ship-draw]', svg)
        gsap.set(draws, { strokeDasharray: len, strokeDashoffset: len })
        const pts = []
        for (let l = 0; l <= len; l += 4) { const p = path.getPointAtLength(l); pts.push([l, p.x, p.y]) }
        const at = (x, y) => {
          let best = 0, bd = Infinity
          pts.forEach(([l, px, py]) => { const d = (px - x) ** 2 + (py - y) ** 2; if (d < bd) { bd = d; best = l } })
          return best / len
        }
        const packets = qa('[data-packet]', svg)
        gsap.set(packets, { autoAlpha: 0 })
        let flowing = false
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: svg, start: 'top 80%', end: 'bottom 55%', scrub: 0.4,
            onUpdate: (self) => {
              const on = self.progress > 0.97
              if (on !== flowing) { flowing = on; gsap.to(packets, { autoAlpha: on ? 1 : 0, duration: 0.3, overwrite: 'auto' }) }
            },
          },
        })
        tl.to(draws, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        qa('[data-ship-node]', svg).forEach((n) => {
          const f = Math.max(0, at(+n.dataset.x, +n.dataset.y) - 0.04)
          tl.fromTo(q('circle', n), { scale: 0.5, transformOrigin: '50% 50%' }, { scale: 1.25, fill: '#FFE066', duration: 0.08 }, f)
          tl.fromTo(q('text', n), { opacity: 0.2, y: 12 }, { opacity: 1, y: 0, duration: 0.08 }, f)
        })
        const rides = packets.map((p, i) => gsap.to(p, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 3, ease: 'none', repeat: -1, delay: i, paused: true }))
        ScrollTrigger.create({ trigger: svg, start: 'top bottom', end: 'bottom top', onToggle: (s) => rides.forEach((t) => (s.isActive ? t.play() : t.pause())) })
      })
      qa('[data-check]').forEach((c) => gsap.from(c, { scale: 0, rotate: -180, duration: 0.8, ease: 'back.out(2.5)', scrollTrigger: { trigger: c, start: 'top 92%' } }))

      /* =============================================================== CONTACT: letters fly in from everywhere */
      const ct = q('[data-contact-title]')
      if (ct) {
        const s = SplitText.create(ct, { type: 'chars' })
        gsap.from(s.chars, {
          yPercent: () => rand(-250, 250), xPercent: () => rand(-150, 150), rotation: () => rand(-120, 120), scale: () => rand(0.3, 2), opacity: 0,
          ease: 'none', stagger: { each: 0.02, from: 'random' },
          scrollTrigger: { trigger: ct, start: 'top 95%', end: 'top 30%', scrub: 0.4 },
        })
      }

      /* =============================================================== FOOTER: letters stretch with speed and pointer */
      const fn = q('[data-footer-name]')
      if (fn) {
        const s = SplitText.create(fn, { type: 'chars' })
        const L = s.chars
        gsap.set(L, { transformOrigin: '50% 100%' })
        gsap.from(L, { yPercent: 110, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: fn, start: 'top bottom', end: 'bottom bottom', scrub: 0.4 } })
        const setY = L.map((c) => gsap.quickSetter(c, 'scaleY'))
        const cur = L.map(() => 1)
        let inView = false, mids = []
        const cache = () => { mids = L.map((c) => { const r = c.getBoundingClientRect(); return r.left + r.width / 2 }) }
        cache()
        ScrollTrigger.addEventListener('refresh', cache)
        cleanups.push(() => ScrollTrigger.removeEventListener('refresh', cache))
        ScrollTrigger.create({ trigger: fn, start: 'top bottom', end: 'bottom top', onToggle: (st) => { inView = st.isActive } })
        tickers.push((t) => {
          if (!inView) return
          const fr = fn.getBoundingClientRect()
          const near = ptr.y > fr.top - 140 && ptr.y < fr.bottom + 80
          const sp = Math.min(Math.abs(vel) / 22, 0.8)
          L.forEach((c, i) => {
            const wave = sp * (0.5 + 0.5 * Math.sin(t * 7 + i * 0.8))
            const p = near ? Math.max(0, 1 - Math.abs(mids[i] - ptr.x) / 240) * 0.6 : 0
            cur[i] += (1 + wave + p - cur[i]) * 0.18
            setY[i](cur[i])
          })
        })
      }

      /* =============================================================== GENERIC */
      qa('[data-split]').forEach((el) => {
        const s = SplitText.create(el, { type: 'lines', mask: 'lines' })
        gsap.from(s.lines, { yPercent: 115, rotation: 6, duration: 1.1, stagger: 0.1, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      qa('[data-scramble]').forEach((el) => {
        gsap.to(el, { duration: 1.2, scrambleText: { text: el.textContent, chars: '01<>/#$%&*', revealDelay: 0.15, speed: 0.6 }, scrollTrigger: { trigger: el, start: 'top 92%' } })
      })
      gsap.set('[data-up]', { autoAlpha: 0, y: 50 })
      ScrollTrigger.batch('[data-up]', {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'back.out(2)', overwrite: true }),
      })
      gsap.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } })

      /* page colour follows the section you are in */
      gsap.set(root, THEMES.canvas)
      // The theme belongs to whichever section (including its pinned scroll length) is under the middle of the screen.
      const zones = qa('[data-bg]').map((sec) => ({ sec, box: () => (sec.parentElement.classList.contains('pin-spacer') ? sec.parentElement : sec) }))
      let theme = 'canvas'
      const pickTheme = () => {
        const mid = window.innerHeight / 2
        let next = theme
        zones.forEach((z) => { if (z.box().getBoundingClientRect().top <= mid) next = z.sec.dataset.bg })
        if (next !== theme) { theme = next; gsap.to(root, { ...THEMES[theme], duration: 0.5, ease: 'power2.out', overwrite: 'auto' }) }
      }
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pickTheme, onRefresh: pickTheme })

      /* =============================================================== DESKTOP: cursor + magnetic buttons */
      if (fine) {
        qa('[data-magnetic]').forEach((b) => {
          const xTo = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
          const yTo = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
          const move = (e) => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.35); yTo((e.clientY - r.top - r.height / 2) * 0.45) }
          const leave = () => { xTo(0); yTo(0) }
          b.addEventListener('mousemove', move)
          b.addEventListener('mouseleave', leave)
          cleanups.push(() => { b.removeEventListener('mousemove', move); b.removeEventListener('mouseleave', leave) })
        })
        const ring = q('[data-cursor]'), dot = q('[data-cursor-dot]')
        gsap.set([ring, dot], { autoAlpha: 1 })
        const rx = gsap.quickTo(ring, 'x', { duration: 0.3, ease: 'power3' })
        const ry = gsap.quickTo(ring, 'y', { duration: 0.3, ease: 'power3' })
        const dx = gsap.quickSetter(dot, 'x', 'px'), dy = gsap.quickSetter(dot, 'y', 'px')
        const text = q('span', ring)
        const move = (e) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY) }
        const over = (e) => {
          const tagged = e.target.closest('[data-cursor-label]')
          ring.classList.toggle('is-label', !!tagged)
          if (tagged) text.textContent = tagged.dataset.cursorLabel
          ring.classList.toggle('is-big', !tagged && !!e.target.closest('a, button, input, textarea'))
        }
        window.addEventListener('mousemove', move)
        window.addEventListener('mouseover', over)
        cleanups.push(() => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) })
      }
    })

    /* ---------------- one ticker: scroll speed drives skew, tapes and footer */
    const skews = qa('[data-skew]').map((el) => gsap.quickSetter(el, 'skewY', 'deg'))
    let lastY = window.scrollY
    const tick = (t) => {
      const y = window.scrollY
      vel += (y - lastY - vel) * 0.2
      lastY = y
      const deg = gsap.utils.clamp(-10, 10, -vel * 0.3)
      skews.forEach((s) => s(deg))
      tickers.forEach((f) => f(t))
    }
    gsap.ticker.add(tick)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      document.removeEventListener('click', onAnchor)
      window.removeEventListener('pointermove', onPtr)
      window.removeEventListener('touchstart', onPtr)
      window.removeEventListener('touchmove', onPtr)
      window.removeEventListener('touchend', offPtr)
      document.documentElement.removeEventListener('mouseleave', offPtr)
      cleanups.forEach((f) => f && f())
      gsap.ticker.remove(tick)
      gsap.ticker.remove(raf)
      ctx.revert()
      lenis.destroy()
      delete window.__lenis
      root.classList.remove('motion')
    }
  }, [])

  return (
    <>
      {/* Intro. If JavaScript never runs, CSS hides it after a few seconds. */}
      <div data-loader className="wild-loader" aria-hidden="true">
        <div className="absolute inset-0 flex">
          {[0, 1, 2, 3, 4].map((i) => <div key={i} data-panel className="flex-1 h-full bg-[#FFE066] border-x-[3px] border-[#14141F] -mx-px" />)}
        </div>
        <div data-boot className="relative h-full flex flex-col justify-end p-[6vw] font-mono text-sm md:text-base text-[#14141F]">
          <div className="space-y-2">
            {BOOT.map(([sym, t]) => (
              <p key={t} data-boot-line><span className={sym === '$' ? 'opacity-50' : 'text-[#FF5FA2]'}>{sym}</span> {t}</p>
            ))}
          </div>
          <div className="mt-8 h-4 w-full bg-white border-[3px] border-[#14141F] rounded-full overflow-hidden">
            <div data-boot-bar className="h-full w-full bg-[#FF5FA2] origin-left scale-x-0" />
          </div>
        </div>
      </div>
      <div data-progress className="wild-progress" aria-hidden="true" />
      <div data-cursor className="wild-ring" aria-hidden="true"><span /></div>
      <div data-cursor-dot className="wild-dot" aria-hidden="true" />
    </>
  )
}

/* Drifting nodes behind the hero, joined when close; they gather toward the pointer or finger. */
function networkField(ptr, small) {
  const cv = document.querySelector('[data-net]')
  if (!cv) return null
  const ctx = cv.getContext('2d')
  let w = 0, h = 0, running = true, frame = 0, pts = []
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2)
    w = cv.offsetWidth; h = cv.offsetHeight
    cv.width = w * dpr; cv.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const n = Math.min(Math.round((w * h) / (small ? 9000 : 15000)), small ? 45 : 110)
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }))
  }
  size()
  window.addEventListener('resize', size)
  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting })
  io.observe(cv)
  const LINK = small ? 110 : 130
  const draw = () => {
    frame = requestAnimationFrame(draw)
    if (!running) return
    const r = cv.getBoundingClientRect()
    const mx = ptr.x - r.left, my = ptr.y - r.top
    ctx.clearRect(0, 0, w, h)
    for (const p of pts) {
      const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy)
      if (d < 220 && d > 1) { p.vx += (dx / d) * 0.03; p.vy += (dy / d) * 0.03 }
      p.vx = (p.vx + (Math.random() - 0.5) * 0.02) * 0.985
      p.vy = (p.vy + (Math.random() - 0.5) * 0.02) * 0.985
      p.x += p.vx; p.y += p.vy
      if (p.x < 0 || p.x > w) p.vx *= -1
      if (p.y < 0 || p.y > h) p.vy *= -1
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < LINK) {
          ctx.strokeStyle = `rgba(255,59,31,${(1 - d / LINK) * 0.4})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        }
      }
      const near = Math.max(0, 1 - Math.hypot(a.x - mx, a.y - my) / 220)
      ctx.fillStyle = near > 0.05 ? `rgba(255,59,31,${0.5 + near * 0.5})` : 'rgba(27,15,46,0.3)'
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6 + near * 2.6, 0, 6.283); ctx.fill()
    }
  }
  draw()
  return () => { cancelAnimationFrame(frame); io.disconnect(); window.removeEventListener('resize', size) }
}
