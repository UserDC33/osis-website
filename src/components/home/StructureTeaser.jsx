import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import MediaFrame from '../ui/MediaFrame'
import officersData from '../../data/officers.json'

const CORE = ['ketua', 'wakil', 'sekretaris', 'bendahara']
const TONES = [0, 2, 1, 3]

function StructureTeaser() {
  return (
    <section className="surface-cream section border-b-2 border-ink">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Struktur Organisasi</p>
            <h2 className="mt-3 max-w-2xl font-display text-section">
              The people{' '}
              <span className="font-serif italic text-osis">behind it.</span>
            </h2>
          </div>
          <Link
            to="/struktur"
            className="font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] underline decoration-2 underline-offset-4 hover:text-osis"
          >
            Struktur Lengkap
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE.map((key, i) => {
            const person = officersData[key]
            if (!person) return null
            return (
              <article
                key={key}
                className={`card-sticker overflow-hidden ${
                  i % 2 === 0 ? 'bg-aqua' : 'bg-blush'
                }`}
                data-reveal
                data-delay={String(Math.min(i + 1, 3))}
              >
                <MediaFrame
                  src={person.photo}
                  alt={`Foto ${person.name}`}
                  label={person.position}
                  tone={TONES[i]}
                  className="aspect-[4/5] w-full border-b-2 border-ink"
                  imgClassName="transition-transform duration-500 hover:scale-105"
                />
                <div className="p-4">
                  <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
                    {person.position}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg leading-tight">{person.name}</h3>
                  <p className="mt-2 line-clamp-2 font-sans text-[13px] leading-snug text-ink/65">
                    {person.bio}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-6 font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
          Periode 2024/2025 · Nama pengurus menyusul
        </p>
      </div>
    </section>
  )
}

export default StructureTeaser
