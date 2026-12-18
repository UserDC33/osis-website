import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Sparkles, Star } from 'lucide-react'
import MediaFrame from '../ui/MediaFrame'
import profileData from '../../data/profile.json'

function Hero() {
  return (
    <section className="surface-aqua relative overflow-hidden border-b-2 border-ink">
      {/* decorative dots + shapes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-2 border-ink/15 sm:h-72 sm:w-72" />
        <div className="absolute bottom-8 left-1/2 h-24 w-24 rounded-full bg-butter/50 blur-[1px]" />
        <Sparkles className="animate-float absolute left-[6%] top-[16%] h-7 w-7 text-ink/40" />
        <Star className="animate-float-slow absolute right-[8%] top-[10%] h-6 w-6 fill-osis text-ink/20" />
      </div>

      <div className="container-wide relative grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div className="lg:col-span-7">
          <p className="eyebrow" data-reveal>
            OSIS SMA Angkasa 1 Jakarta · 2024/2025
          </p>

          <h1 className="mt-5 font-display text-hero" data-reveal data-delay="1">
            <span className="block">MAKE</span>
            <span className="block">
              YOUR SCHOOL{' '}
              <span className="font-serif italic tracking-[-0.02em] text-osis">life</span>
            </span>
            <span className="mt-1 inline-flex items-baseline gap-3">
              <span className="relative inline-block">
                MATTER
                <svg
                  viewBox="0 0 220 14"
                  className="absolute -bottom-1 left-0 w-full text-osis sm:-bottom-2"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9c40-6 90-8 216-5"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-osis">.</span>
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl font-sans text-base leading-relaxed text-ink/75 sm:text-lg"
            data-reveal
            data-delay="2"
          >
            Bersama OSIS SMA Angkasa 1 Jakarta, ciptakan pengalaman, inspirasi, dan perubahan
            positif.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" data-reveal data-delay="3">
            <Link to="/tentang" className="btn-sticker btn-osis">
              Kenali OSIS Kami
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/galeri" className="btn-sticker btn-cream">
              Lihat Kegiatan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-10 font-grotesk text-[10px] font-bold uppercase tracking-[0.26em] text-ink/50">
            {profileData.tagline} · Sejak 1985
          </p>
        </div>

        {/* Collage */}
        <div className="relative lg:col-span-5" data-reveal data-delay="1">
          <div className="relative mx-auto max-w-[420px] lg:max-w-none">
            <MediaFrame
              label="Kegiatan siswa OSIS"
              alt="Dokumentasi kegiatan siswa OSIS SMA Angkasa 1 Jakarta"
              tone={1}
              eager
              className="aspect-[4/5] w-full -rotate-2 rounded-[28px] border-2 border-ink shadow-hard-lg"
            />

            <div className="absolute -left-3 -top-4 rotate-[-8deg] rounded-2xl border-2 border-ink bg-osis px-3 py-2 shadow-hard-sm sm:-left-6">
              <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                Est. 1985
              </p>
            </div>

            <div className="absolute -bottom-7 -right-2 w-[190px] rotate-[5deg] rounded-2xl border-2 border-ink bg-cream p-3 shadow-hard sm:-right-6 sm:w-[220px]">
              <p className="font-serif text-lg italic leading-tight text-ink">
                “Berbakti, berprestasi, berkarakter.”
              </p>
              <p className="mt-2 font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/50">
                Tagline OSIS
              </p>
            </div>

            <div
              className="absolute -right-4 top-1/3 hidden rotate-12 rounded-full border-2 border-ink bg-butter px-4 py-4 text-center shadow-hard-sm sm:block"
              aria-hidden="true"
            >
              <p className="font-display text-sm leading-none">50+</p>
              <p className="mt-1 font-grotesk text-[8px] font-bold uppercase tracking-[0.12em]">
                Siswa
                <br />
                aktif
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
