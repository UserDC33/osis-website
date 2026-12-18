import React from 'react'
import { Link } from 'react-router-dom'
import MediaFrame from '../ui/MediaFrame'
import profile from '../../data/profile.json'
import officers from '../../data/officers.json'

/**
 * Hero — quiet editorial opening.
 * Left: eyebrow, huge display headline with serif accent, lead, dual links, meta line.
 * Right: single image with caption (editorial photo credit style).
 */
function Hero() {
  return (
    <section className="relative surface-paper" aria-labelledby="hero-title">
      <div className="container-wide py-18 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="eyebrow">
                OSIS · SMA ANGKASA 1 JAKARTA · 2024/2025
              </p>
              <h1
                id="hero-title"
                className="mt-5 font-display text-hero font-bold uppercase leading-[0.9]"
              >
                BUAT HIDUP SEKOLAH
                <br />
                <span className="font-serif font-medium italic text-osis">BERARTI</span>
              </h1>
            </div>

            <div className="mt-8">
              <p className="font-sans text-lead max-w-[480px] text-ink/65">
                Kami percaya organisasi siswa bukan soal jabatan — soal kolaborasi nyata,
                ide yang terealisasi, dan jejak yang dibiarkan untuk generasi berikutnya.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/program" className="btn btn-osis">
                  Lihat Program Kami
                </Link>
                <Link to="/kontak" className="btn btn-ghost">
                  Hubungi Kami
                </Link>
              </div>

              <p className="meta mt-8">
                <span>OSIS {profile.schoolName}</span>
                <span className="h-3 w-px bg-ink/20" aria-hidden="true" />
                <span>Periode 2024/2025</span>
                <span className="h-3 w-px bg-ink/20" aria-hidden="true" />
                <span>{officers.bidang.length} Bidang</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 -z-10 opacity-[0.04] paper-grain" aria-hidden="true" />
            <MediaFrame
              plate="01 / HERO"
              caption="Foto: Dokumentasi OSIS · Periodik 2024"
              className="aspect-[4/5] w-full"
              ratio="aspect-[4/5]"
            />
            <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.18em] text-ink/40 text-right">
              Sekretariat OSIS — SMA Angkasa 1 Jakarta
            </p>
          </div>
        </div>

        <div className="mt-16 rule" data-reveal data-delay="4" aria-hidden="true" />
      </div>
    </section>
  )
}

export default Hero
