// Layout only. Every data-* attribute is a hook for the animation engine (Engine.jsx).
import {
  SWAP_WORDS, BAND_ONE, BAND_TWO, STACK, COUNTS, PROJECTS, EXTRAS, PIPELINE, GITHUB,
} from '../lib/content'

const label = 'font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] opacity-60'

/* ------------------------------------------------------------------ HERO */
export function Hero() {
  return (
    <section data-hero data-bg="canvas" className="relative h-[100svh] overflow-hidden">
      {/* cartoon sky */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div data-sun className="absolute right-[1%] md:right-auto md:left-[38%] top-[7%] md:top-[9%] w-[26vw] max-w-[150px] md:w-[11vw] aspect-square z-20 md:z-auto">
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <g data-sun-rays>{Array.from({ length: 12 }, (_, i) => <rect key={i} x="46" y="-6" width="8" height="18" rx="4" fill="#FFE066" stroke="#14141F" strokeWidth="3" transform={`rotate(${i * 30} 50 50)`} />)}</g>
            <circle cx="50" cy="50" r="30" fill="#FFE066" stroke="#14141F" strokeWidth="4" />
            <circle cx="40" cy="46" r="3.5" fill="#14141F" /><circle cx="60" cy="46" r="3.5" fill="#14141F" />
            <path d="M38 58 Q50 68 62 58" fill="none" stroke="#14141F" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
        {[['4%', '30%', 'w-[34vw] md:w-[16vw]'], ['56%', '4%', 'w-[28vw] md:w-[12vw]'], ['22%', '58%', 'hidden md:block md:w-[14vw]'], ['70%', '46%', 'w-[30vw] md:w-[10vw]'], ['47%', '83%', 'hidden md:block md:w-[11vw]']].map(([l, t, w], i) => (
          <div key={i} data-cloud className={`absolute ${w}`} style={{ left: l, top: t }}>
            <svg viewBox="0 0 200 110" className="w-full h-auto overflow-visible"><path d="M40 95 Q10 95 12 70 Q14 48 40 50 Q44 22 75 25 Q95 5 122 22 Q150 12 162 42 Q192 44 190 70 Q188 95 160 95 Z" fill="#fff" stroke="#14141F" strokeWidth="6" strokeLinejoin="round" /><path d="M48 80 Q60 88 74 82" fill="none" stroke="#C9E8FF" strokeWidth="6" strokeLinecap="round" /></svg>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 photo-shadow">
      <div data-hero-photo className="absolute inset-0 hero-photo">
        <img src="/hillary.jpg" alt="Hillary Chukwuma Prince" className="w-full h-full object-cover" style={{ objectPosition: 'center 18%' }} />
        <div data-hero-shade className="absolute inset-0 bg-[#14141F] opacity-0" />
      </div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end px-[4vw] pb-[5svh] pt-24 pointer-events-none">
        <p data-hero-out className="mb-3 md:mb-5">
          <span data-hero-fade className="inline-flex items-center gap-2 font-mono text-[11px] md:text-sm">
            <span className="w-2 h-2 rounded-full bg-[color:var(--hi)] animate-pulse" />
            AWS SAA-C03 in progress · Open to remote roles
          </span>
        </p>

        <h1 data-hero-name className="toon-text font-display font-bold uppercase leading-[0.86] tracking-tight whitespace-nowrap" style={{ fontSize: 'clamp(3rem, 15vw, 17rem)' }}>
          <span className="block">Hillary</span>
          <span className="block">Prince<span className="text-[#FFE066]">.</span></span>
        </h1>

        <div data-hero-out className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <p data-hero-fade className="font-sans text-lg md:text-2xl leading-snug max-w-xl">
            Backend depth. Cloud direction.<br />
            I build <span data-swap className="swap font-semibold text-[color:var(--hi)]"><span>{SWAP_WORDS[0]}</span></span>
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3 pointer-events-auto">
            <a href="#work" data-magnetic className="btn btn-solid">View work</a>
            <a href="/resume.pdf" download data-magnetic className="btn btn-line">Resume ↓</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ CROSSED BANDS */
function BandItems({ items }) {
  return (
    <>
      {[0, 1].map(k => (
        <span key={k} className="flex items-center shrink-0">
          {items.map(t => (
            <span key={t} className="flex items-center shrink-0">
              <span className="px-[0.6em]">{t}</span>
              <span className="text-[0.7em]">✳</span>
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

export function Bands() {
  return (
    <section aria-hidden="true" className="relative h-[30vh] md:h-[46vh] overflow-hidden flex items-center select-none">
      <div data-band style={{ transform: 'rotate(-5deg)' }} className="absolute left-[-10%] w-[120%] bg-[#FF5FA2] text-[#14141F] border-y-[4px] border-[#14141F] py-3 md:py-4 z-10">
        <div data-band-track data-dir="1" data-skew className="flex w-max font-display font-bold uppercase text-3xl md:text-6xl whitespace-nowrap">
          <BandItems items={BAND_ONE} />
        </div>
      </div>
      <div data-band style={{ transform: 'rotate(4deg)' }} className="absolute left-[-10%] w-[120%] bg-[#FFE066] text-[#14141F] border-y-[4px] border-[#14141F] py-3 md:py-4">
        <div data-band-track data-dir="-1" data-skew className="flex w-max font-mono uppercase text-lg md:text-3xl whitespace-nowrap">
          <BandItems items={BAND_TWO} />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ ABOUT */
export function About() {
  return (
    <section id="about" data-bg="canvas" className="relative px-[4vw] py-[16vh]">
      <p data-scramble className={`${label} mb-10`}>01 — About</p>

      <p data-read className="font-display font-bold tracking-tight leading-[1.08] max-w-[20ch] md:max-w-[24ch]" style={{ fontSize: 'clamp(1.9rem, 5vw, 5rem)' }}>
        I started with <em className="hl">Django</em> building APIs. I ended up debugging race conditions in <em className="hl">NestJS</em> at midnight.
        Now I want to own the <em className="hl">infrastructure</em> those systems run on.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mt-[12vh] border-t border-line pt-10">
        {COUNTS.map(c => (
          <div key={c.label} data-up>
            <p className="font-display font-extrabold leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)' }}>
              <span className="toon-text" data-count={c.to} data-from={c.from || 0} data-suffix={c.suffix || ''}>{c.to}{c.suffix || ''}</span>
            </p>
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-widest opacity-60 mt-3 max-w-[18ch]">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16 mt-[10vh] max-w-5xl">
        <p data-up className="font-sans text-base md:text-lg leading-relaxed opacity-70">
          I&apos;m a third-year Computer Science student at FUTO and a graduate of the ALX Backend
          Engineering Programme. I also serve as Secretary General of ASICTS, FUTO&apos;s ICT student association.
        </p>
        <p data-up className="font-sans text-base md:text-lg leading-relaxed opacity-70">
          Right now I&apos;m working through AWS SAA-C03: IAM done, compute and storage in progress. Not
          certified yet, and I won&apos;t overclaim it. The goal is a remote cloud or backend role.
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ STACK DRUM */
export function Stack() {
  return (
    <section id="stack" data-stack data-bg="night" className="relative min-h-[100svh] overflow-hidden flex flex-col justify-center px-[4vw] py-24">
      <div className="absolute top-24 left-[4vw] right-[4vw] flex justify-between">
        <span data-scramble className={label}>02 — Stack</span>
        <span className={label}><span data-drum-count>01</span> / {String(STACK.length).padStart(2, '0')}</span>
      </div>

      <div className="drum-wrap">
        <div data-drum className="drum toon-text font-display font-bold uppercase tracking-tight leading-[1.08]" style={{ fontSize: 'clamp(3.2rem, 14vw, 10rem)' }}>
          {STACK.map(s => <div key={s} className="drum-item">{s}</div>)}
        </div>
      </div>

      <p className="absolute bottom-10 left-[4vw] right-[4vw] font-sans text-sm opacity-60 max-w-md">
        Tools from my production work and the projects below. Keep scrolling to spin it.
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------ WORK (horizontal) */
export function Work() {
  return (
    <section id="work" data-bg="night" className="relative">
      <div data-work-pin className="relative h-[100svh] flex flex-col overflow-hidden">
        <div className="px-[4vw] pt-20 md:pt-24 flex items-end justify-between gap-6 shrink-0">
          <div>
            <p data-scramble className={`${label} mb-2`}>03 — Selected work</p>
            <h2 data-split className="toon-text font-display font-bold tracking-tight leading-none" style={{ fontSize: 'clamp(2rem, 4.6vw, 4rem)' }}>
              Things I&apos;ve shipped
            </h2>
          </div>
          <div className="hidden md:block w-48 h-px bg-line relative overflow-hidden mb-3">
            <div data-work-bar className="absolute inset-0 bg-[color:var(--hi)] origin-left scale-x-0" />
          </div>
        </div>

        <div data-work-scroller className="flex-1 min-h-0 flex items-center overflow-x-auto py-4 md:py-6">
          <div data-work-track className="flex items-center gap-[5vw] md:gap-[4vw] px-[6vw] md:px-[17vw] w-max">
            {PROJECTS.map(p => (
              <article key={p.title} data-work-card
                className="work-card relative shrink-0 w-[88vw] md:w-[66vw] rounded-[24px] md:rounded-[28px] overflow-hidden bg-white toon-box flex flex-col md:flex-row text-[#14141F]">
                <a href={p.live || p.repo} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" data-cursor-label="Open ↗"
                  className="relative block h-[28%] md:h-auto md:w-[44%] overflow-hidden shrink-0 bg-[#8ED1FC] border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#14141F]">
                  <img data-work-img data-skew src={p.image} alt="" loading="lazy" width={960} height={600}
                    className="absolute inset-y-0 -left-[10%] w-[120%] max-w-none h-full object-cover object-top" />
                </a>
                <div data-work-body className="flex-1 min-h-0 overflow-hidden p-5 md:p-7 flex flex-col">
                  <div className="flex items-center justify-between font-mono text-[10px] md:text-xs text-[#55556A] mb-2 md:mb-3">
                    <span>{p.num}</span><span>{p.tag} · {p.year}</span>
                  </div>
                  <h3 className="font-display font-extrabold tracking-tight leading-none mb-3 flex flex-wrap items-center gap-3" style={{ fontSize: 'clamp(1.4rem, 2.3vw, 2.3rem)' }}>
                    {p.title}
                    {p.flagship && <span className="font-mono text-[10px] font-normal text-[color:var(--hi)] border border-[color:var(--hi)] px-2 py-0.5 rounded-full uppercase tracking-widest">flagship</span>}
                  </h3>
                  <p data-work-desc className="font-sans text-[13px] md:text-[14px] text-[#3A3A4E] leading-[1.55] mb-3">{p.desc}</p>
                  <p className="font-mono text-[10px] md:text-[11px] text-[#55556A] leading-relaxed mb-4">{p.stack.join('  ·  ')}</p>
                  <div className="mt-auto flex gap-2">
                    {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" data-magnetic className="btn btn-light">Live ↗</a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" data-magnetic className="btn btn-ghost">Code ↗</a>}
                  </div>
                </div>
              </article>
            ))}

            <article data-work-card className="work-card relative shrink-0 w-[88vw] md:w-[66vw] rounded-[24px] md:rounded-[28px] bg-[#FF5FA2] toon-box text-[#14141F] p-6 md:p-12 flex flex-col justify-between">
              <p className="font-mono text-xs uppercase tracking-widest opacity-80">Also built</p>
              <div className="space-y-4">
                {EXTRAS.map(x => (
                  <div key={x.title} className="border-b-[3px] border-[#14141F]/30 pb-3">
                    <p className="font-display font-bold text-2xl md:text-4xl">{x.title}{x.href && <a href={x.href} target="_blank" rel="noopener noreferrer" className="ml-2 text-base align-middle">↗</a>}</p>
                    <p className="font-sans text-sm opacity-90">{x.desc}</p>
                  </div>
                ))}
              </div>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" data-magnetic className="btn btn-dark self-start">All on GitHub ↗</a>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ SHIP (pipeline) */
const DESK = { d: 'M80 220 C 200 220, 320 120, 440 120 S 640 220, 760 220 S 1000 120, 1120 120', nodes: [[80, 220, 0, 58], [440, 120, 0, -40], [760, 220, 0, 58], [1120, 120, 0, -40]] }
const MOB = { d: 'M70 70 C 70 200, 290 190, 290 320 S 70 440, 70 570 S 290 690, 290 820', nodes: [[70, 70, 34, 8], [290, 320, -34, 8], [70, 570, 34, 8], [290, 820, -34, 8]] }
const STAGES = ['git push', 'GitHub Actions', 'Vercel', 'Browser']

function ShipSvg({ geo, viewBox, className, id }) {
  return (
    <svg data-ship viewBox={viewBox} className={className} role="img" aria-label="Pipeline: git push, then GitHub Actions, then Vercel, then the browser">
      <path d={geo.d} fill="none" stroke="#14141F" strokeWidth="4" strokeDasharray="2 16" strokeLinecap="round" opacity="0.5" />
      <path data-ship-draw d={geo.d} fill="none" stroke="#14141F" strokeWidth="16" strokeLinecap="round" />
      <path id={id} data-ship-path data-ship-draw d={geo.d} fill="none" stroke="#FF5FA2" strokeWidth="9" strokeLinecap="round" />
      {geo.nodes.map(([x, y, dx, dy], i) => (
        <g key={STAGES[i]} data-ship-node data-x={x} data-y={y}>
          <circle cx={x} cy={y} r="17" fill="#FFFFFF" stroke="#14141F" strokeWidth="5" />
          <text x={x + dx} y={y + dy} textAnchor={dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle'} fontSize="24" fill="currentColor" className="font-mono">{STAGES[i]}</text>
        </g>
      ))}
      {[0, 1, 2].map(i => (
        <g key={i} data-packet>
          <circle r="13" fill="#FFE066" stroke="#14141F" strokeWidth="4" />
          <circle r="4" fill="#14141F" />
        </g>
      ))}
    </svg>
  )
}

export function Ship() {
  return (
    <section id="ship" data-bg="canvas" className="relative px-[4vw] py-[16vh]">
      <p data-scramble className={`${label} mb-6`}>04 — How this site ships</p>
      <h2 data-split className="toon-text font-display font-bold tracking-tight leading-[0.98] mb-6" style={{ fontSize: 'clamp(3rem, 9vw, 9rem)' }}>
        Push. Test. <span className="text-[#FF5FA2]">Live.</span>
      </h2>
      <p data-up className="font-sans text-base md:text-lg leading-relaxed opacity-70 max-w-2xl mb-[8vh]">
        A static Next.js export. GitHub Actions builds it and fails on any high-severity vulnerability, then Vercel
        deploys it. FlowState&apos;s CI goes further: it applies, rolls back and re-applies every database migration before a merge.
      </p>

      <ShipSvg geo={DESK} viewBox="0 0 1200 300" id="ship-desk" className="hidden md:block w-full h-auto overflow-visible" />
      <ShipSvg geo={MOB} viewBox="0 0 360 890" id="ship-mob" className="md:hidden w-full h-auto overflow-visible" />

      <div className="grid md:grid-cols-4 gap-6 md:gap-8 mt-[8vh]">
        {PIPELINE.map((s, i) => (
          <div key={s.name} data-up className="border-t border-line pt-5">
            <div className="flex items-center gap-3 mb-2">
              <span data-check className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-[3px] border-[#14141F] ${s.done ? 'bg-[#FF5FA2]' : 'bg-white'}`}>
                {s.done
                  ? <svg width="12" height="10" viewBox="0 0 10 8" fill="none" aria-hidden="true"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  : <span className="font-mono text-[10px]">{i + 1}</span>}
              </span>
              <p className="font-sans font-semibold">{s.name}{!s.done && <span className="font-mono text-[10px] font-normal opacity-60 ml-2 uppercase tracking-widest">next</span>}</p>
            </div>
            <p className="font-sans text-sm leading-relaxed opacity-70">{s.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ FOOTER */
export function Footer() {
  return (
    <footer className="relative px-[4vw] pt-[14vh] pb-6 overflow-hidden">
      <p data-footer-name aria-hidden="true" className="toon-text font-display font-bold uppercase leading-[0.85] tracking-tight whitespace-nowrap select-none" style={{ fontSize: 'clamp(3.4rem, 17vw, 19rem)' }}>
        Hillary<span className="text-[#FFE066]">.</span>
      </p>
      <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs opacity-70">
        <p>&copy; {new Date().getFullYear()} Hillary Chukwuma Prince · Port Harcourt, Nigeria</p>
        <a href="#" data-magnetic className="btn btn-line !text-xs">Back to top ↑</a>
        <p>Deployed on Vercel · Checked by GitHub Actions</p>
      </div>
    </footer>
  )
}
