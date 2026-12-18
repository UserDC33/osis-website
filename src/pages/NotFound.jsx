import React from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="surface-sky flex min-h-[60vh] items-center justify-center" data-reveal>
      <div className="container-narrow text-center">
        <p className="font-display text-[clamp(6rem,18vw,14rem)] font-bold uppercase leading-none text-charcoal/10 tracking-[-0.05em]" aria-hidden="true">
          404
        </p>
        <h1 className="mt-[-2rem] font-display text-section font-bold uppercase leading-[1.0] text-charcoal">
          Halaman
          <br />
          <span className="font-serif font-medium italic text-osis">tidak ditemukan.</span>
        </h1>
        <p className="mt-5 font-sans text-lead text-charcoal/55 max-w-[420px] mx-auto">
          Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.
        </p>
        <Link to="/" className="btn-sticker btn-sticker-charlcoal mt-8 inline-flex">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  )
}

export default NotFound
