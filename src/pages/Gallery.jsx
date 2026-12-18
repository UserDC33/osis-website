import React, { useMemo, useState } from 'react'
import MediaFrame from '../components/ui/MediaFrame'
import Lightbox from '../components/ui/Lightbox'
import HorizontalRail from '../components/ui/HorizontalRail'
import galleryData from '../data/gallery.json'

// Varying card widths keep the editorial collage rhythm while scrolling horizontally.
const WIDTHS = [
  'w-[74vw] sm:w-[260px] lg:w-[300px]',
  'w-[74vw] sm:w-[320px] lg:w-[400px]',
  'w-[74vw] sm:w-[280px] lg:w-[340px]',
  'w-[74vw] sm:w-[240px] lg:w-[280px]',
  'w-[74vw] sm:w-[340px] lg:w-[420px]',
]

function Gallery() {
  const [category, setCategory] = useState('Semua')
  const [index, setIndex] = useState(null)

  const categories = ['Semua', ...new Set(galleryData.map((g) => g.category))]

  const items = useMemo(
    () => (category === 'Semua' ? galleryData : galleryData.filter((g) => g.category === category)),
    [category]
  )

  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i === null ? i : i === 0 ? items.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === null ? i : i === items.length - 1 ? 0 : i + 1))

  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-14 sm:py-20">
          <p className="eyebrow" data-reveal>
            Galeri
          </p>
          <h1
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,5.75rem)] leading-[0.9] tracking-[-0.03em]"
            data-reveal
            data-delay="1"
          >
            Every moment,{' '}
            <span className="font-serif italic text-osis">documented.</span>
          </h1>
          <p
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75"
            data-reveal
            data-delay="2"
          >
            Kumpulan dokumentasi kegiatan OSIS SMA Angkasa 1 Jakarta. Geser ke samping untuk
            menjelajah, klik foto untuk melihat versi besar.
          </p>
        </div>
      </section>

      <section className="surface-cream section">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2" data-reveal>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat)
                  setIndex(null)
                }}
                className={`rounded-full border-2 border-ink px-4 py-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.08em] transition-all ${
                  category === cat ? 'bg-osis shadow-hard-sm' : 'hover:bg-butter'
                }`}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8" data-reveal data-delay="1">
            <HorizontalRail
              key={category}
              ariaLabel="Galeri dokumentasi OSIS"
              hint="Geser / scroll ke samping"
            >
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  data-rail-item
                  onClick={() => setIndex(i)}
                  aria-label={`Lihat foto: ${item.title}`}
                  className={`group relative h-[300px] shrink-0 snap-start overflow-hidden rounded-3xl border-2 border-ink text-left transition-transform duration-300 hover:-translate-y-1 sm:h-[340px] lg:h-[400px] ${WIDTHS[i % WIDTHS.length]}`}
                >
                  <MediaFrame
                    src={item.thumbnail || item.image}
                    alt={item.title}
                    label={item.title}
                    tone={i}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                    <span className="block font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-osis">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-display text-base leading-tight text-cream sm:text-lg">
                      {item.title}
                    </span>
                  </span>
                </button>
              ))}
            </HorizontalRail>
          </div>

          {items.length === 0 && (
            <p className="mt-10 font-sans text-ink/60">Belum ada dokumentasi di kategori ini.</p>
          )}

          <p className="mt-6 font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
            Klik foto untuk memperbesar · {items.length} dokumentasi
          </p>
        </div>
      </section>

      <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} />
    </>
  )
}

export default Gallery
