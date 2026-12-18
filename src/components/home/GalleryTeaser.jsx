import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import gallery from '../../data/gallery.json'
import HorizontalRail from '../ui/HorizontalRail'
import Lightbox from '../ui/Lightbox'
import MediaFrame from '../ui/MediaFrame'

function GalleryTeaser() {
  const items = gallery.slice(0, 8)
  const [lbOpen, setLbOpen] = useState(null)

  const open = (i) => setLbOpen(i)
  const close = () => setLbOpen(null)
  const prev = () => setLbOpen((i) => (i === 0 ? items.length - 1 : i - 1))
  const next = () => setLbOpen((i) => (i === items.length - 1 ? 0 : i + 1))

  return (
    <section className="surface-charcoal" aria-labelledby="gallery-teaser-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8">
          <div data-reveal>
            <p className="eyebrow text-cream/55">GALERI DOKUMENTASI</p>
            <h2
              id="gallery-teaser-title"
              className="font-display text-section font-bold uppercase leading-[1.0] text-cream"
            >
              Kegiatan
              <br />
              <span className="font-serif font-medium italic text-yellow">kami.</span>
            </h2>
          </div>
          <Link to="/galeri" className="link-line">
            Semua galeri
          </Link>
        </div>

        <HorizontalRail
          tone="dark"
          hint="Gunakan scroll mouse / geser untuk mengeksplor"
          ariaLabel="Galeri dokumentasi OSIS"
          trackClassName="pb-4"
        >
          {items.map((img, i) => (
            <figure
              key={img.id}
              className="snap-start shrink-0"
              style={{ width: 'clamp(240px, 28vw, 300px)' }}
              data-reveal
              data-delay={String((i % 4) + 1)}
              data-rail-item
            >
              <button
                type="button"
                onClick={() => open(i)}
                className="frame w-full aspect-square"
                aria-label={`Buka ${img.title} di lightbox`}
              >
                <MediaFrame
                  src={img.thumbnail || img.image}
                  alt={img.title}
                  plate={String(i + 1).padStart(2, '0')}
                  className="h-full w-full"
                />
              </button>
              <figcaption className="mt-3 font-sans text-[10px] leading-snug text-cream/60">
                <p className="font-medium uppercase tracking-[0.18em]">{img.category}</p>
                <p className="font-display text-card font-bold text-cream">{img.title}</p>
              </figcaption>
            </figure>
          ))}
        </HorizontalRail>

        <Lightbox items={items} index={lbOpen} onClose={close} onPrev={prev} onNext={next} />
      </div>
    </section>
  )
}

export default GalleryTeaser
