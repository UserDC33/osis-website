import React, { useState, useMemo } from 'react'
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
      <section className="section surface-paper" aria-labelledby="programs-title">
        <div className="container-wide py-10 lg:py-16">
          <p className="eyebrow">PROGRAM KERJA</p>
          <h1
            id="programs-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92]"
          >
            Program
            <br />
            <span className="font-serif font-medium italic text-osis">periode ini.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-ink/65">
            Semua program kerja OSIS SMA Angkasa 1 Jakarta periode 2024/2025. Difokuskan
            pada pengembangan potensi, karakter, dan kontribusi nyata bagi sekolah serta masyarakat.
          </p>
        </div>
      </section>

      <section className="section surface-cream" aria-labelledby="programs-filter-title">
        <div className="container-wide">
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
                className={`relative font-sans text-[10px] font-medium uppercase px-2 py-2 transition-colors ${
                  active === cat
                    ? 'text-ink'
                    : 'text-ink/45 hover:text-ink/70'
                }`}
                style={{ letterSpacing: '0.18em' }}
              >
                {cat}
                {active === cat && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px bg-ink"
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
                className="card card-hover flex flex-col"
                data-reveal
                data-delay={String((i % 4) + 1)}
              >
                <div className="relative flex-1 flex flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="plate text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                    <span className="tag">{prog.category}</span>
                  </div>
                  <h3 className="font-display text-card font-bold uppercase leading-tight text-ink flex-1">
                    {prog.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-ink/60 flex-1">
                    {prog.description}
                  </p>
                  {prog.tags && prog.tags.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {prog.tags.slice(0, 4).map((tag, ti) => (
                        <span
                          key={ti}
                          className="font-sans text-[9px] font-medium uppercase tracking-[0.16em] text-ink/45 border border-ink/15 px-2.5 py-1"
                          style={{ borderRadius: '2px' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="p-5 sm:p-6 border-t border-ink/10 bg-cream/50">
                  <a
                    href={`/program/${prog.id}`}
                    className="link-line w-full justify-center"
                  >
                    Selengkapnya
                  </a>
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full py-16 text-center font-sans text-ink/50">
                Tidak ada program di kategori ini.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section surface-ink on-ink">
        <div className="container-wide text-center">
          <p className="eyebrow text-cream/55">HUBUNGI KAMI</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Punya ide
            <br />
            <span className="font-serif font-medium italic text-butter">program baru?</span>
          </h2>
          <a href="/kontak" className="btn btn-cream mt-8 inline-flex">
            Kirim Usulan
          </a>
        </div>
      </section>
    </>
  )
}

export default Programs
