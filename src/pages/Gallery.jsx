import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import gallery from '../data/gallery.json'
import { HorizontalRail, Lightbox, MediaFrame } from '../components/ui'

const categories = ['Semua', ...new Set(gallery.map((g) => g.category))]

function Gallery() {
  const [active, setActive] = useState('Semua')
  const [lbOpen, setLbOpen] = useState(null)

  const filtered = useMemo(
    () => (active === 'Semua' ? gallery : gallery.filter((g) => g.category === active)),
    [active]
  )

  const items = filtered.map((g, i) => ({
    id: g.id,
    title: g.title,
    category: g.category,
    image: g.image,
    thumbnail: g.thumbnail || g.image,
    description: g.description,
  }))

  const open = (i) => setLbOpen(i)
  const close = () => setLbOpen(null)
  const prev = () =>
    setLbOpen((i) => (i === 0 ? items.length - 1 : i - 1))
  const next = () =>
    setLbOpen((i) => (i === items.length - 1 ? 0 : i + 1))

  return (
    <>
      <section className="surface-sky" aria-labelledby="gallery-title">
        <div className="container-wide py-16 sm:py-20">
          <p className="eyebrow">GALERI DOKUMENTASI</p>
          <h1
            id="gallery-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
          >
            Momen
            <br />
            <span className="font-serif font-medium italic text-osis">terindah.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-charcoal/65">
            Koleksi dokumentasi kegiatan OSIS SMA Angkasa 1 Jakarta. Setiap foto menceritakan
            kenangan, kolaborasi, dan semangat bersama.
          </p>
        </div>
      </section>

      <section className="surface-cream" aria-labelledby="gallery-filter-title">
        <div className="container-wide py-16 sm:py-20">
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

          <HorizontalRail
            key={active}
            className="pb-4"
            ariaLabel="Galeri dokumentasi kegiatan OSIS"
          >
            {items.map((item, i) => (
              <article
                key={item.id}
                className="card-sticker card-sticker-sky w-[clamp(260px,78vw,320px)] shrink-0 cursor-pointer"
                data-reveal
                data-delay={String((i % 4) + 1)}
                data-rail-item
                onClick={() => open(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    open(i)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Buka galeri: ${item.title}`}
              >
                <MediaFrame
                  src={item.thumbnail}
                  alt={item.title}
                  plate={String(i + 1).padStart(2, '0')}
                  caption={item.title}
                  className="aspect-[4/5] w-full"
                />
              </article>
            ))}
          </HorizontalRail>

          <Lightbox
            items={items}
            index={lbOpen}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        </div>
      </section>

      <section className="surface-charcoal">
        <div className="container-wide py-16 sm:py-20 text-center">
          <p className="eyebrow text-cream/55">INGIN MENYAMBUNG?</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Bagikan
            <br />
            <span className="font-serif font-medium italic text-yellow">momenmu.</span>
          </h2>
          <Link to="/kontak" className="btn-sticker btn-sticker-cream mt-8 inline-flex">
            Kirim Dokumentasi
          </Link>
        </div>
      </section>
    </>
  )
}

export default Gallery
