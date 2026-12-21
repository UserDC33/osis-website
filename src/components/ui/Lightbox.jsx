import React, { useEffect } from 'react'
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
    'absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border-2 bg-sky/90 backdrop-blur-sm text-charcoal transition-all duration-200 hover:bg-sky hover:scale-105 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-sky'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 dark:bg-[#0d0d0d]/95 p-4 sm:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto: ${item.title}`}
      onClick={onClose}
    >
      <div className="absolute left-5 top-5 hidden font-grotesk text-micro font-medium uppercase tracking-[0.18em] text-cream/50 sm:block">
        {item.category} — {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center border-2 bg-sky/90 backdrop-blur-sm text-charcoal transition-all duration-200 hover:bg-sky hover:scale-105 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 focus:ring-offset-sky sm:right-5 sm:top-5"
        aria-label="Tutup galeri"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      <div className="w-full max-w-3xl animate-page-in" onClick={(e) => e.stopPropagation()}>
        <MediaFrame
          src={item.image || item.thumbnail}
          alt={item.title}
          caption={item.title}
          plate={item.category}
          eager
          className="aspect-[4/3] w-full border-2 border-cream/30"
        />
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-bold leading-tight text-cream sm:text-2xl">
            {item.title}
          </h3>
          <p className="font-grotesk text-micro font-medium uppercase tracking-[0.18em] text-cream/55">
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
