import React from 'react'
import { Link } from 'react-router-dom'
import programs from '../../data/programs.json'
import HorizontalRail from '../ui/HorizontalRail'

function ProgramCarousel() {
  const items = programs.slice(0, 6)

  return (
    <section className="surface-sky" aria-labelledby="program-teaser-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <p className="eyebrow">PROGRAM KERJA</p>
            <h2
              id="program-teaser-title"
              className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
            >
              Program
              <br />
              <span className="font-serif font-medium italic text-osis">periode ini.</span>
            </h2>
          </div>
          <Link to="/program" className="link-line">
            Semua program
          </Link>
        </div>

        <HorizontalRail
          hint="Gunakan scroll mouse / geser untuk mengeksplor"
          ariaLabel="Program kerja OSIS"
          trackClassName="pb-4"
        >
          {items.map((prog, i) => (
            <article
              key={prog.id}
              className="card-sticker card-sticker-sky snap-start shrink-0"
              style={{ width: 'clamp(280px, 32vw, 360px)' }}
              data-reveal
              data-delay={String((i % 4) + 1)}
              data-rail-item
            >
              <div className="p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <span className="plate text-charcoal/40">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sticker sticker-osis">{prog.category}</span>
                </div>
                <h3 className="font-display text-card font-bold uppercase leading-tight text-charcoal">
                  {prog.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal/60">
                  {prog.description}
                </p>
                {prog.tags && prog.tags.length ? (
                  <div className="mt-4 flex flex-wrap gap-2" data-reveal data-delay="2">
                    {prog.tags.slice(0, 3).map((tag, ti) => (
                      <span
                        key={ti}
                        className="font-grotesk text-micro font-medium uppercase tracking-[0.16em] text-charcoal/45 border border-charcoal/15 px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <Link
                  to={`/program/${prog.id}`}
                  className="link-line mt-5"
                  data-reveal
                  data-delay="3"
                >
                  Selengkapnya
                </Link>
              </div>
            </article>
          ))}
        </HorizontalRail>
      </div>
    </section>
  )
}

export default ProgramCarousel
