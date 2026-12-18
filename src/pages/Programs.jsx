import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import programs from '../data/programs.json'
import MediaFrame from '../components/ui/MediaFrame'

const categories = ['Semua', ...new Set(programs.map((p) => p.category))]

function Programs() {
  const [active, setActive] = useState('Semua')
  const filtered = useMemo(
    () => (active === 'Semua' ? programs : programs.filter((p) => p.category === active)),
    [active]
  )

  return (
    <>
      <section className="surface-sky" aria-labelledby="programs-title">
        <div className="container-wide py-16 sm:py-20">
          <p className="eyebrow">PROGRAM KERJA</p>
          <h1
            id="programs-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
          >
            Program
            <br />
            <span className="font-serif font-medium italic text-osis">periode ini.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-charcoal/65">
            Semua program kerja OSIS SMA Angkasa 1 Jakarta periode 2024/2025. Difokuskan
            pada pengembangan potensi, karakter, dan kontribusi nyata bagi sekolah serta masyarakat.
          </p>
        </div>
      </section>

      <section className="surface-cream" aria-labelledby="programs-filter-title">
        <div className="container-wide py-16 sm:py-20">
          <div
            role="tablist"
            className="flex flex-wrap items-center gap-4"
            aria-label="Filter kategori program"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`relative font-grotesk text-micro font-medium uppercase px-2 py-2 transition-colors ${
                  active === cat
                    ? 'text-charcoal'
                    : 'text-charcoal/45 hover:text-charcoal/70'
                }`}
              >
                {cat}
                {active === cat && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px bg-charcoal"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prog, i) => (
              <article
                key={prog.id}
                className="card-sticker card-sticker-sky flex flex-col"
                data-reveal
                data-delay={String((i % 4) + 1)}
              >
                <div className="relative flex-1 flex flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="plate text-charcoal/30">{String(i + 1).padStart(2, '0')}</span>
                    <span className="sticker sticker-osis">{prog.category}</span>
                  </div>
                  <h3 className="font-display text-card font-bold uppercase leading-tight text-charcoal flex-1">
                    {prog.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal/60 flex-1">
                    {prog.description}
                  </p>
                  {prog.tags && prog.tags.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {prog.tags.slice(0, 4).map((tag, ti) => (
                        <span
                          key={ti}
                          className="font-grotesk text-micro font-medium uppercase tracking-[0.16em] text-charcoal/45 border border-charcoal/15 px-2.5 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="p-5 sm:p-6 border-t border-charcoal/10 bg-sky/50">
                  <Link
                    to="/program"
                    className="link-line w-full justify-center"
                  >
                    Selengkapnya
                  </Link>
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full py-16 text-center font-sans text-charcoal/50">
                Tidak ada program di kategori ini.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="surface-charcoal">
        <div className="container-wide py-16 sm:py-20 text-center">
          <p className="eyebrow text-cream/55">HUBUNGI KAMI</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Punya ide
            <br />
            <span className="font-serif font-medium italic text-yellow">program baru?</span>
          </h2>
          <Link to="/kontak" className="btn-sticker btn-sticker-cream mt-8 inline-flex">
            Kirim Usulan
          </Link>
        </div>
      </section>
    </>
  )
}

export default Programs
