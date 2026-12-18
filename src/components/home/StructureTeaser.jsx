import React from 'react'
import { Link } from 'react-router-dom'
import officers from '../../data/officers.json'
import MediaFrame from '../ui/MediaFrame'

const CORE = ['ketua', 'wakil', 'sekretaris', 'bendahara']

// Show role only if name is placeholder
const displayName = (name, role) => {
  const placeholder = name && /^\[.*\]$/.test(name.trim())
  return placeholder ? role : name
}

const isPlaceholder = (name) => name && /^\[.*\]$/.test(name.trim())

function StructureTeaser() {
  return (
    <section className="surface-cream" aria-labelledby="structure-teaser-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div data-reveal>
            <p className="eyebrow">STRUKTUR ORGANISASI</p>
            <h2
              id="structure-teaser-title"
              className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
            >
              Pengurus
              <br />
              <span className="font-serif font-medium italic text-osis">inti.</span>
            </h2>
          </div>
          <Link to="/struktur" className="link-line">
            Lihat seluruh struktur
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE.map((key, i) => {
            const o = officers[key]
            const placeholder = isPlaceholder(o.name)
            return (
              <article
                key={key}
                className="relative"
                data-reveal
                data-delay={String(i + 1)}
              >
                <div className="relative aspect-[3/4]">
                  <MediaFrame
                    src={o.photo}
                    alt={placeholder ? o.position : o.name}
                    plate={String(i + 1).padStart(2, '0')}
                    caption={isPlaceholder(o.name) ? "" : o.position}
                    className="h-full w-full"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-display text-card font-bold leading-tight text-charcoal">
                    {displayName(o.name, o.position)}
                  </p>
                  {!placeholder && (
                    <p className="mt-1 font-sans text-sm text-charcoal/55">{o.position}</p>
                  )}
                  {placeholder && (
                    <p className="mt-1 font-sans text-sm italic text-charcoal/45">
                      Nama belum dipublikasikan
                    </p>
                  )}
                  <p className="mt-2 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/40">
                    Periode {o.period}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link to="/struktur" className="btn-sticker btn-sticker-charcoal inline-flex">
            Lihat seluruh struktur organisasi
          </Link>
        </div>
      </div>
    </section>
  )
}

export default StructureTeaser
