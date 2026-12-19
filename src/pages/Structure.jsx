import React from 'react'
import { Link } from 'react-router-dom'
import officers from '../data/officers.json'
import MediaFrame from '../components/ui/MediaFrame'

const CORE = ['ketua', 'wakil', 'sekretaris', 'bendahara']

// Show role only if name is placeholder
const displayName = (name, role) => {
  const placeholder = name && /^\[.*\]$/.test(name.trim())
  return placeholder ? role : name
}

const isPlaceholder = (name) => name && /^\[.*\]$/.test(name.trim())

function Structure() {
  return (
    <>
      <section className="surface-sky" aria-labelledby="structure-title">
        <div className="container-wide py-16 sm:py-20">
          <p className="eyebrow">STRUKTUR ORGANISASI</p>
          <h1
            id="structure-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
          >
            Pengurus
            <br />
            <span className="font-serif font-medium italic text-osis">periode 2024/2025.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-charcoal/65">
            Struktur organisasi yang transparan, kolaboratif, dan terbuka untuk aspirasi
            seluruh siswa SMA Angkasa 1 Jakarta.
          </p>
        </div>
      </section>

      <section className="surface-cream" aria-labelledby="structure-core-title">
        <div className="container-wide py-16 sm:py-20">
          <h2
            id="structure-core-title"
            className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
          >
            Inti
            <br />
            <span className="font-serif font-medium italic text-osis">kepemimpinan.</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>
      </section>

      {officers.bidang && officers.bidang.length > 0 ? (
        officers.bidang.map((bid, bi) => (
          <section
            key={bid.name}
            className={`${bi % 2 === 0 ? 'surface-sky' : 'surface-cream'}`}
            aria-labelledby={`division-${bid.name.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <div className="container-wide py-16 sm:py-20">
              <div className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5" data-reveal>
                  <p className="eyebrow">BIDANG</p>
                  <h2
                    id={`division-${bid.name.replace(/\s+/g, '-').toLowerCase()}`}
                    className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
                  >
                    {bid.name}
                  </h2>
                  <p className="mt-5 font-sans text-lead text-charcoal/65">
                    {bid.koordinator.bio}
                  </p>
                </div>

                <div className="lg:col-span-3" data-reveal>
                  <div className="relative aspect-[3/4]">
                    <MediaFrame
                      src={bid.koordinator.photo}
                      alt={isPlaceholder(bid.koordinator.name) ? 'Koordinator' : bid.koordinator.name}
                      plate="KD"
                      caption="Koordinator"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <p className="font-display text-card font-bold leading-tight text-charcoal">
                      {displayName(bid.koordinator.name, bid.koordinator.position)}
                    </p>
                    {!isPlaceholder(bid.koordinator.name) && (
                      <p className="mt-1 font-sans text-sm text-charcoal/55">Koordinator</p>
                    )}
                    {isPlaceholder(bid.koordinator.name) && (
                      <p className="mt-1 font-sans text-sm italic text-charcoal/45">
                        Nama belum dipublikasikan
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-4" data-reveal data-delay="1">
                  <h3 className="font-display text-card font-bold leading-tight text-charcoal">
                    Anggota Bidang
                  </h3>
                  <ul className="mt-6 space-y-4 font-sans text-sm">
                    {bid.anggota.map((a, ai) => (
                      <li
                        key={ai}
                        className="flex items-center gap-4 py-2 border-b border-charcoal/10 last:border-b-0"
                      >
                        <div className="relative aspect-square w-12 h-12 flex-shrink-0" data-reveal>
                          <MediaFrame
                            src={a.photo}
                            alt={isPlaceholder(a.name) ? 'Anggota' : a.name}
                            plate={String(ai + 1).padStart(2, '0')}
                            className="h-full w-full"
                          />
                        </div>
                        <span className="text-charcoal/65 min-w-0">
                          {displayName(a.name, `Anggota ${String(ai + 1).padStart(2, '0')}`)}
                        </span>
                        {isPlaceholder(a.name) && (
                          <span className="ml-auto font-sans text-xs italic text-charcoal/35">
                            Nama belum dipublikasikan
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ))
      ) : (
        <section className="surface-sky">
          <div className="container-wide py-16 sm:py-20 text-center">
            <p className="font-sans text-lead text-charcoal/55">
              Data struktur organisasi sedang disiapkan.
            </p>
          </div>
        </section>
      )}

      <section className="surface-charcoal">
        <div className="container-wide py-16 sm:py-20 text-center">
          <p className="eyebrow text-cream/55">KONTAK</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Hubungi
            <br />
            <span className="font-serif font-medium italic text-yellow">pengurus.</span>
          </h2>
          <Link to="/kontak" className="btn-sticker btn-sticker-cream mt-8 inline-flex">
            Kirim Pesan
          </Link>
        </div>
      </section>
    </>
  )
}

export default Structure
