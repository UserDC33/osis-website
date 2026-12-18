import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import programsData from '../../data/programs.json'

const TONES = ['bg-blush', 'bg-butter', 'bg-cream', 'bg-osis']

function ProgramCarousel() {
  const trackRef = useRef(null)

  const scrollBy = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('[data-card]')
    const distance = card ? card.offsetWidth + 20 : 320
    track.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  return (
    <section className="surface-aqua section border-b-2 border-ink">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Program Kerja</p>
            <h2 className="mt-3 max-w-2xl font-display text-section">
              Things we actually{' '}
              <span className="font-serif italic text-osis">do.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-cream text-ink transition hover:bg-osis"
              aria-label="Program sebelumnya"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-osis text-ink transition hover:bg-cream"
              aria-label="Program berikutnya"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
          data-reveal
          data-delay="1"
        >
          {programsData.map((program, i) => (
            <article
              key={program.id}
              data-card
              className={`card-sticker flex w-[78vw] max-w-[340px] shrink-0 snap-start flex-col p-6 sm:w-[340px] ${
                TONES[i % TONES.length]
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="pill bg-cream/70">{program.category}</span>
                <span className="font-display text-2xl leading-none text-ink/25">
                  0{i + 1}
                </span>
              </div>

              <h3 className="mt-5 font-display text-card leading-tight">{program.title}</h3>
              <p className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-ink/75">
                {program.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(program.tags || []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/30 px-2 py-0.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.08em] text-ink/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between border-t-2 border-ink/15 pt-4">
                <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                  {program.status} · {program.period}
                </span>
                <Link
                  to="/program"
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-ink text-cream transition hover:bg-osis hover:text-ink"
                  aria-label={`Detail program ${program.title}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4" data-reveal>
          <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/50">
            Geser untuk melihat semua program →
          </p>
          <Link
            to="/program"
            className="font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] underline decoration-2 underline-offset-4 hover:text-osis"
          >
            Semua Program Kerja
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProgramCarousel
