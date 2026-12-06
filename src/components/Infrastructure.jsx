'use client'

import useReveal from '../hooks/useReveal'

const steps = [
  { name: 'GitHub',         detail: 'The source of truth. Every change is a commit with a diff I can review and roll back.',done: true },
  { name: 'GitHub Actions', detail: 'CI builds the site and audits its dependencies on every push. Nothing ships unless it passes.',        done: true },
  { name: 'Vercel',         detail: 'Deploys main automatically and serves the static build from a global CDN over HTTPS.',                  done: true },
  { name: 'AWS',            detail: 'Next: the same static build on S3 + CloudFront with a custom domain, as hands-on SAA-C03 practice.',  done: false },
]

const pipeline = ['git push', 'GitHub Actions', 'Vercel', 'Browser']

export default function Infrastructure() {
  const ref = useReveal()

  return (
    <section id="infrastructure" ref={ref} className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-t border-rule">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-12 md:mb-16 reveal">
          <p className="font-mono text-xs text-muted uppercase tracking-widest">03 — Infrastructure</p>
          <h2 className="font-display font-bold text-2xl md:text-4xl text-ink">How this site ships</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          <div className="reveal" style={{ transitionDelay: '0.08s' }}>
            <p className="font-sans text-lg font-light text-ink leading-relaxed mb-4">
              Intentionally simple, and fully automated. I push code; a pipeline
              checks it and puts it live.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed mb-8">
              The site is a static Next.js export. GitHub Actions builds it and fails
              on any high-severity vulnerability in its dependencies, then Vercel deploys
              it. My projects use the same habits: FlowState&apos;s CI also applies, rolls
              back and re-applies every database migration before a change can merge.
            </p>

            {/* Diagram */}
            <div>
              <p className="font-mono text-[10px] text-muted/50 uppercase tracking-widest mb-4">Pipeline</p>
              <div className="flex flex-wrap items-center gap-1">
                {pipeline.map((node, i, arr) => (
                  <span key={node} className="flex items-center gap-1">
                    <span className={`font-mono text-xs px-3 py-2 border ${
                      i === 0 || i === arr.length - 1
                        ? 'border-rule text-muted'
                        : 'border-accent/40 text-accent bg-accent-bg'
                    }`}>
                      {node}
                    </span>
                    {i < arr.length - 1 && (
                      <span className="text-rule text-sm select-none">→</span>
                    )}
                  </span>
                ))}
              </div>
              <p className="font-mono text-[10px] text-muted/40 mt-3 uppercase tracking-widest">
                HTTPS everywhere · Zero manual deploys
              </p>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: '0.16s' }}>
            {steps.map(({ name, detail, done }, i) => (
              <div key={name} className="flex gap-4 py-5 border-b border-rule last:border-0">
                <div className={`w-6 h-6 rounded-full shrink-0 mt-0.5 flex items-center justify-center ${
                  done ? 'bg-accent' : 'border border-rule'
                }`}>
                  {done
                    ? <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    : <span className="font-mono text-[9px] text-muted">{i + 1}</span>
                  }
                </div>
                <div>
                  <p className={`font-sans text-sm font-semibold mb-0.5 ${done ? 'text-ink' : 'text-muted'}`}>
                    {name}{!done && <span className="font-mono text-[10px] font-normal text-muted/70 ml-2 uppercase tracking-widest">next</span>}
                  </p>
                  <p className="font-sans text-sm text-muted leading-relaxed">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
