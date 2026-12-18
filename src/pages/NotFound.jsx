import React from 'react'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

function NotFound() {
  return (
    <section className="surface-osis flex min-h-[70vh] items-center">
      <div className="container-wide text-center">
        <p className="font-display text-[clamp(5rem,20vw,14rem)] leading-[0.8] tracking-[-0.05em] text-ink/20">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl leading-tight sm:text-5xl">
          Halaman ini belum{' '}
          <span className="font-serif italic">ada.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md font-sans text-base text-ink/70">
          Mungkin tautannya salah, atau halaman sudah dipindahkan. Kembali ke beranda dan mulai
          dari sana.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-sticker btn-ink">
            <Home className="h-4 w-4" />
            Ke Beranda
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="btn-sticker btn-cream"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </button>
        </div>
      </div>
    </section>
  )
}

export default NotFound
