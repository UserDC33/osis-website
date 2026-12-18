import React, { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import MediaFrame from './MediaFrame'

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const open = index !== null && Boolean(items[index])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose, onPrev, onNext])

  if (!open) return null
  const item = items[index]
  const navBtn =
    'absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center border border-cream/30 bg-transparent text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto: ${item.title}`}
      onClick={onClose}
    >
      <div className="absolute left-5 top-5 hidden font-sans text-[10px] uppercase tracking-[0.24em] text-cream/50 sm:block">
        {item.category} — {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center border border-cream/30 text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink sm:right-5 sm:top-5"
        aria-label="Tutup galeri"
      >
        <X className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        className={`${navBtn} left-2 sm:left-5`}
        aria-label="Foto sebelumnya"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        className={`${navBtn} right-2 sm:right-5`}
        aria-label="Foto berikutnya"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="w-full max-w-3xl animate-page-in" onClick={(e) => e.stopPropagation()}>
        <MediaFrame
          src={item.image || item.thumbnail}
          alt={item.title}
          caption={item.title}
          plate={item.category}
          eager
          className="aspect-[4/3] w-full border border-cream/25"
        />
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-bold leading-tight text-cream sm:text-2xl">
            {item.title}
          </h3>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-cream/55">
            {item.category} · {index + 1}/{items.length}
          </p>
        </div>
        {item.description ? (
          <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-cream/65">
            {item.description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export default Lightbox
