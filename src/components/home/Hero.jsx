import React from 'react'
import { Link } from 'react-router-dom'
import MediaFrame from '../ui/MediaFrame'
import profile from '../../data/profile.json'
import officers from '../../data/officers.json'

/**
 * Hero — asymmetric, bold type as image.
 * Sky canvas, charcoal ink, OSIS orange accent.
 * Geometric floating elements, plate placeholder.
 */
function Hero() {
  return (
    <section className="relative surface-sky" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-30" aria-hidden="true" />

      {/* Geometric floating elements */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-osis/20 animate-float-slow" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/3 right-1/5 w-24 h-24 rotate-12 bg-pink/30 animate-float" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/6 w-16 h-16 -rotate-6 bg-yellow/40 animate-float-fast" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/3 right-1/4 w-20 h-20 rounded-lg bg-osis/15 animate-float-slow" aria-hidden="true" />

      <div className="container-wide relative py-18 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col justify-between" data-reveal>
            <div>
              <p className="eyebrow">
                OSIS · SMA ANGKASA 1 JAKARTA · 2024/2025
              </p>
              <h1
                id="hero-title"
                className="mt-5 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
              >
                MAKE YOUR
                <br />
                SCHOOL LIFE
                <br />
                <span className="font-serif font-medium italic text-osis">MATTER.</span>
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3" aria-hidden="true">
                <span className="sticker sticker-osis">★</span>
                <span className="sticker sticker-pink">★</span>
                <span className="sticker sticker-yellow">★</span>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-sans text-lead max-w-[480px] text-charcoal/70">
                Kami percaya organisasi siswa bukan soal jabatan — soal kolaborasi nyata,
                ide yang terealisasi, dan jejak yang dibiarkan untuk generasi berikutnya.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/program" className="btn-sticker btn-sticker-osis">
                  Lihat Program Kami
                </Link>
                <Link to="/kontak" className="btn-sticker btn-sticker-charcoal">
                  Hubungi Kami
                </Link>
              </div>

              <p className="meta mt-8">
                <span>OSIS {profile.schoolName}</span>
                <span className="h-3 w-px bg-charcoal/20" aria-hidden="true" />
                <span>Periode 2024/2025</span>
                <span className="h-3 w-px bg-charcoal/20" aria-hidden="true" />
                <span>{officers.bidang.length} Bidang</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative" data-reveal data-delay="1">
            <MediaFrame
              plate=""
              caption="Foto: (placeholder) · Periode 2024/2025"
              className="aspect-[4/5] w-full"
            />
            <p className="mt-3 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/40 text-right">
              Sekretariat OSIS — SMA Angkasa 1 Jakarta
            </p>
          </div>
        </div>

        <div className="mt-16 rule-strong" data-reveal data-delay="2" aria-hidden="true" />
      </div>
    </section>
  )
}

export default Hero
