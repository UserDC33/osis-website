import React, { useMemo, useState } from 'react'
import MediaFrame from '../components/ui/MediaFrame'
import Lightbox from '../components/ui/Lightbox'
import galleryData from '../data/gallery.json'

const SPANS = [
  'aspect-[4/5]',
  'aspect-square',
  'aspect-[3/4]',
  'aspect-square',
  'aspect-[4/5]',
  'aspect-[3/4]',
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
            Kumpulan dokumentasi kegiatan OSIS SMA Angkasa 1 Jakarta. Klik foto untuk melihat versi
            besar.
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

          <div className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3 xl:columns-4">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border-2 border-ink text-left transition-transform duration-300 hover:-translate-y-1 sm:mb-4 sm:rounded-3xl"
                aria-label={`Lihat foto: ${item.title}`}
              >
                <MediaFrame
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  label={item.title}
                  tone={i}
                  className={`w-full ${SPANS[i % SPANS.length]}`}
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <span className="block bg-cream px-3 py-2">
                  <span className="block font-grotesk text-[9px] font-bold uppercase tracking-[0.16em] text-osis">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block font-display text-sm leading-tight">
                    {item.title}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {items.length === 0 && (
            <p className="mt-10 font-sans text-ink/60">Belum ada dokumentasi di kategori ini.</p>
          )}
        </div>
      </section>

      <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} />
    </>
  )
}

export default Gallery
