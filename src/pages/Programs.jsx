import React, { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import programsData from '../data/programs.json'

const TONES = ['bg-blush', 'bg-butter', 'bg-aqua', 'bg-osis']
const STATUSES = ['Semua', ...new Set(programsData.map((p) => p.category))]

function Programs() {
  const [filter, setFilter] = useState('Semua')

  const filtered = useMemo(
    () => (filter === 'Semua' ? programsData : programsData.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-14 sm:py-20">
          <p className="eyebrow" data-reveal>
            Program Kerja
          </p>
          <h1
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,5.75rem)] leading-[0.9] tracking-[-0.03em]"
            data-reveal
            data-delay="1"
          >
            Rencana besar,{' '}
            <span className="font-serif italic text-osis">langkah nyata.</span>
          </h1>
          <p
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75"
            data-reveal
            data-delay="2"
          >
            Program kerja OSIS periode 2024/2025 — dari akademik, seni, olahraga, hingga
            pengembangan karakter siswa.
          </p>
        </div>
      </section>

      <section className="surface-cream section">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2" data-reveal>
            {STATUSES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border-2 border-ink px-4 py-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.08em] transition-all ${
                  filter === cat
                    ? 'bg-osis shadow-hard-sm'
                    : 'bg-transparent hover:bg-butter'
                }`}
                aria-pressed={filter === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((program, i) => (
              <article
                key={program.id}
                className={`card-sticker flex flex-col p-6 ${TONES[i % TONES.length]}`}
                data-reveal
                data-delay={String(Math.min((i % 3) + 1, 3))}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="pill bg-cream/70">{program.category}</span>
                  <span className="font-display text-3xl leading-none text-ink/20">
                    0{i + 1}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-card leading-tight">{program.title}</h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink/75">
                  {program.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(program.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink/30 px-2 py-0.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.08em] text-ink/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 border-t-2 border-ink/15 pt-4">
                  <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">
                    {program.status} · {program.period}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink/60" />
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-10 font-sans text-ink/60">Belum ada program di kategori ini.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Programs
