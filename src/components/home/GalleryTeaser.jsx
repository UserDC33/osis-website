import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import MediaFrame from '../ui/MediaFrame'
import Lightbox from '../ui/Lightbox'
import HorizontalRail from '../ui/HorizontalRail'
import galleryData from '../../data/gallery.json'

const COLLAGE_WIDTHS = [
  'w-[78vw] sm:w-[340px] lg:w-[420px]',
  'w-[62vw] sm:w-[240px] lg:w-[280px]',
  'w-[70vw] sm:w-[280px] lg:w-[320px]',
  'w-[62vw] sm:w-[240px] lg:w-[280px]',
  'w-[78vw] sm:w-[340px] lg:w-[420px]',
  'w-[70vw] sm:w-[280px] lg:w-[320px]',
]

function GalleryTeaser() {
  const [index, setIndex] = useState(null)
  const items = galleryData.slice(0, 6)

  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i === null ? i : i === 0 ? items.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === null ? i : i === items.length - 1 ? 0 : i + 1))

  return (
    <section className="surface-ink section border-b-2 border-ink">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow text-cream/70">Galeri</p>
            <h2 className="mt-3 max-w-2xl font-display text-section text-cream">
              Caught in the{' '}
              <span className="font-serif italic text-osis">moment.</span>
            </h2>
          </div>
          <Link to="/galeri" className="btn-sticker btn-cream">
            Buka Galeri
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8" data-reveal data-delay="1">
          <HorizontalRail
            ariaLabel="Galeri dokumentasi OSIS"
            hint="Geser / scroll ke samping"
            tone="dark"
          >
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                data-rail-item
                onClick={() => setIndex(i)}
                className={`group relative h-[260px] shrink-0 snap-start overflow-hidden rounded-2xl border-2 border-cream/80 text-left transition-transform duration-300 hover:-translate-y-1 sm:h-[320px] sm:rounded-3xl ${COLLAGE_WIDTHS[i % COLLAGE_WIDTHS.length]}`}
                aria-label={`Lihat foto: ${item.title}`}
              >
                <MediaFrame
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  label={item.title}
                  tone={i}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <span className="block font-grotesk text-[9px] font-bold uppercase tracking-[0.16em] text-osis">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-display text-sm leading-tight text-cream sm:text-base">
                    {item.title}
                  </span>
                </span>
              </button>
            ))}
          </HorizontalRail>
        </div>

        <p className="mt-4 font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-cream/45">
          Klik foto untuk memperbesar · {galleryData.length} dokumentasi
        </p>
      </div>

      <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} />
    </section>
  )
}

export default GalleryTeaser
