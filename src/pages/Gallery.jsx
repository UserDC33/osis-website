import React, { useState, useMemo } from 'react'
import gallery from '../data/gallery.json'
import HorizontalRail from '../components/ui/HorizontalRail'
import Lightbox from '../components/ui/Lightbox'
import MediaFrame from '../components/ui/MediaFrame'

const categories = ['Semua', ...new Set(gallery.map((g) => g.category))]

function Gallery() {
  const [active, setActive] = useState('Semua')
  const [lbOpen, setLbOpen] = useState(null)

  const filtered = useMemo(
    () => (active === 'Semua' ? gallery : gallery.filter((g) => g.category === active)),
    [active]
  )

  const open = (i) => setLbOpen(i)
  const close = () => setLbOpen(null)
  const prev = () =>
    setLbOpen((i) => (i === 0 ? filtered.length - 1 : i - 1))
  const next = () =>
    setLbOpen((i) => (i === filtered.length - 1 ? 0 : i + 1))

  return (
    <>
      <section className="section surface-paper" aria-labelledby="gallery-title">
        <div className="container-wide py-10 lg:py-16">
          <p className="eyebrow">GALERI DOKUMENTASI</p>
          <h1
            id="gallery-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92]"
          >
            Kegiatan
            <br />
            <span className="font-serif font-medium italic text-osis">kami.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-ink/65">
            Dokumentasi visual kegiatan OSIS SMA Angkasa 1 Jakarta. Setiap foto menyimpan
            jejak kolaborasi, kreativitas, dan semangat siswa.
          </p>
        </div>
      </section>

      <section className="section surface-cream" aria-labelledby="gallery-filter-title">
        <div className="container-wide">
          <div
            role="tablist"
            className="flex flex-wrap items-center gap-4 mb-10"
            aria-label="Filter kategori galeri"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => {
                  setActive(cat)
                  close()
                }}
                className={`relative font-sans text-[10px] font-medium uppercase px-2 py-2 transition-colors ${
                  active === cat ? 'text-ink' : 'text-ink/45 hover:text-ink/70'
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

          <HorizontalRail
            tone="light"
            hint={filtered.length ? 'Gunakan scroll mouse / geser untuk mengeksplor' : ''}
            ariaLabel="Galeri dokumentasi OSIS"
            trackClassName="pb-4"
          >
            {filtered.map((img, i) => (
              <figure
                key={img.id}
                className="snap-start shrink-0"
                style={{ width: 'clamp(260px, 30vw, 340px)' }}
                data-reveal
                data-delay={String((i % 4) + 1)}
                data-rail-item
              >
                <button
                  type="button"
                  onClick={() => open(i)}
                  className="frame w-full aspect-[4/3]"
                  aria-label={`Buka ${img.title} di lightbox`}
                >
                  <MediaFrame
                    src={img.thumbnail || img.image}
                    alt={img.title}
                    plate={String(i + 1).padStart(2, '0')}
                    className="h-full w-full"
                  />
                </button>
                <figcaption className="mt-3 font-sans text-[10px] leading-snug text-ink/60">
                  <p className="font-medium uppercase tracking-[0.18em]">{img.category}</p>
                  <p className="font-display text-card font-bold text-ink">{img.title}</p>
                </figcaption>
              </figure>
            ))}
            {filtered.length === 0 && (
              <div
                className="snap-start shrink-0 flex items-center justify-center min-w-[280px] py-16 text-center"
                data-rail-item
              >
                <p className="font-sans text-ink/45">Tidak ada foto di kategori ini.</p>
              </div>
            )}
          </HorizontalRail>

          <Lightbox
            items={filtered}
            index={lbOpen}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        </div>
      </section>

      <section className="section surface-ink on-ink">
        <div className="container-wide text-center">
          <p className="eyebrow text-cream/55">INGIN MENYAMBUNG?</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Bagikan
            <br />
            <span className="font-serif font-medium italic text-butter">momenmu.</span>
          </h2>
          <a href="/kontak" className="btn btn-cream mt-8 inline-flex">
            Kirim Dokumentasi
          </a>
        </div>
      </section>
    </>
  )
}

export default Gallery
