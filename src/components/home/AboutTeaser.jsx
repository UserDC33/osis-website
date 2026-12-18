import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Quote } from 'lucide-react'
import MediaFrame from '../ui/MediaFrame'
import profileData from '../../data/profile.json'

const { about } = profileData

function AboutTeaser() {
  return (
    <section className="surface-cream section border-b-2 border-ink">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Visual */}
          <div className="relative lg:col-span-5" data-reveal>
            <MediaFrame
              label="Kegiatan OSIS"
              alt="Dokumentasi kegiatan OSIS SMA Angkasa 1 Jakarta"
              tone={0}
              className="aspect-[4/5] w-full rotate-1 rounded-[28px] border-2 border-ink shadow-hard"
            />
            <div className="absolute -bottom-6 left-2 w-[85%] -rotate-2 rounded-2xl border-2 border-ink bg-butter p-4 shadow-hard sm:left-6">
              <Quote className="h-4 w-4 text-ink/50" />
              <p className="mt-1 font-serif text-base italic leading-snug text-ink sm:text-lg">
                {about.vision}
              </p>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 lg:pt-4">
            <p className="eyebrow" data-reveal>
              Tentang Kami
            </p>
            <h2 className="mt-4 font-display text-section leading-[0.95]" data-reveal data-delay="1">
              More Than Just An{' '}
              <span className="font-serif italic text-osis">Organization.</span>
            </h2>

            <p
              className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75 sm:text-lg"
              data-reveal
              data-delay="2"
            >
              {about.history}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3" data-reveal data-delay="2">
              {about.mission.slice(0, 3).map((item, i) => (
                <div
                  key={item}
                  className={`rounded-2xl border-2 border-ink p-4 ${
                    i === 1 ? 'bg-blush' : i === 2 ? 'bg-butter' : 'bg-aqua'
                  }`}
                >
                  <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/50">
                    0{i + 1}
                  </span>
                  <p className="mt-2 font-sans text-[13px] leading-snug text-ink/85">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4" data-reveal data-delay="3">
              <Link to="/tentang" className="btn-sticker btn-ink">
                Baca Selengkapnya
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/50">
                Visi · Misi · Nilai
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutTeaser
