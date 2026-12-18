import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Target, Compass, Heart } from 'lucide-react'
import MediaFrame from '../components/ui/MediaFrame'
import profileData from '../data/profile.json'

const { about, tagline, organizationName, schoolName } = profileData

function About() {
  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-14 sm:py-20">
          <p className="eyebrow" data-reveal>
            Tentang Kami
          </p>
          <h1
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,6rem)] leading-[0.9] tracking-[-0.03em]"
            data-reveal
            data-delay="1"
          >
            Lebih dari sekadar{' '}
            <span className="font-serif italic text-osis">organisasi.</span>
          </h1>
          <p
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75 sm:text-lg"
            data-reveal
            data-delay="2"
          >
            {organizationName} adalah rumah bagi siswa {schoolName} untuk berkarya, bersuara, dan
            tumbuh bersama.
          </p>
        </div>
      </section>

      <section className="surface-cream section border-b-2 border-ink">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-5" data-reveal>
            <MediaFrame
              label="Dokumentasi OSIS"
              alt="Dokumentasi kegiatan OSIS"
              tone={3}
              className="aspect-[4/5] w-full -rotate-1 rounded-[28px] border-2 border-ink shadow-hard"
            />
            <div className="absolute -right-2 -top-5 rotate-6 rounded-2xl border-2 border-ink bg-osis px-4 py-3 shadow-hard-sm">
              <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.16em] text-ink/70">
                Tagline
              </p>
              <p className="mt-0.5 max-w-[150px] font-display text-sm leading-tight">{tagline}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-section" data-reveal>
              Sejarah singkat
            </h2>
            <p
              className="mt-5 font-sans text-base leading-relaxed text-ink/75 sm:text-lg"
              data-reveal
              data-delay="1"
            >
              {about.history}
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="card-sticker bg-blush p-6" data-reveal data-delay="1">
                <Target className="h-6 w-6" />
                <h3 className="mt-3 font-display text-xl">Visi</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink/75">{about.vision}</p>
              </div>
              <div className="card-sticker bg-butter p-6" data-reveal data-delay="2">
                <Compass className="h-6 w-6" />
                <h3 className="mt-3 font-display text-xl">Misi</h3>
                <ul className="mt-2 space-y-2">
                  {about.mission.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 font-sans text-sm leading-snug text-ink/75"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-osis" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal>
              <Link to="/struktur" className="btn-sticker btn-ink">
                Lihat Pengurus
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/program" className="btn-sticker btn-ghost">
                Program Kerja
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-osis section">
        <div className="container-wide">
          <p className="eyebrow" data-reveal>
            Nilai Kami
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-section" data-reveal data-delay="1">
            Tiga hal yang kami pegang.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {tagline.split(',').map((word, i) => (
              <div
                key={word}
                className="rounded-3xl border-2 border-ink bg-cream p-6 shadow-hard"
                data-reveal
                data-delay={String(Math.min(i + 1, 3))}
              >
                <Heart className="h-5 w-5 text-osis" />
                <p className="mt-4 font-display text-2xl leading-none">{word.trim()}</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink/65">
                  Prinsip yang kami bawa di setiap program dan kegiatan.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default About
