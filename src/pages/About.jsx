import React from 'react'
import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import officers from '../data/officers.json'
import MediaFrame from '../components/ui/MediaFrame'

function About() {
  return (
    <>
      <section className="section surface-paper" aria-labelledby="about-title">
        <div className="container-wide py-10 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">TENTANG OSIS</p>
              <h1
                id="about-title"
                className="mt-4 font-display text-hero font-bold uppercase leading-[0.92]"
              >
                Lebih dari sekadar
                <br />
                <span className="font-serif font-medium italic text-osis">organisasi.</span>
              </h1>
              <p className="mt-6 max-w-[540px] font-sans text-lead text-ink/65">
                {profile.about.history}
              </p>
            </div>
            <div className="lg:col-span-5">
              <MediaFrame
                plate="01 / TENTANG"
                caption="Foto: Dokumentasi OSIS · Periodik 2024"
                className="aspect-[4/5] w-full"
              />
              <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.18em] text-ink/40">
                Sekretariat OSIS — SMA Angkasa 1 Jakarta
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-cream" aria-labelledby="about-history-title">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="about-history-title"
                className="font-display text-section font-bold uppercase leading-[1.0]"
              >
                Tujuan
                <br />
                <span className="font-serif font-medium italic text-osis">bersama.</span>
              </h2>
              <div className="mt-8 space-y-6 font-sans text-sm leading-relaxed">
                <ul className="space-y-3 border-t border-ink/10 pt-6">
                  {profile.about.goals.map((g) => (
                    <li key={g} className="flex gap-3 text-ink/65">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-osis" aria-hidden="true" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="border-l border-ink/20 pl-8" data-reveal>
                <p className="font-serif text-2xl italic leading-snug text-ink/80">
                  &ldquo;{profile.tagline}&rdquo;
                </p>
                <p className="mt-4 font-sans text-[10px] uppercase tracking-[0.18em] text-ink/45">
                  Tagline OSIS {profile.schoolName}
                </p>
              </div>
              <div className="mt-10 grid gap-4 border-t border-ink/10 pt-6 sm:grid-cols-3" data-reveal>
                <dl className="space-y-1">
                  <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-ink/45">Periode</dt>
                  <dd className="font-display text-card font-bold text-ink">2024/2025</dd>
                </dl>
                <dl className="space-y-1">
                  <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-ink/45">Bidang</dt>
                  <dd className="font-display text-card font-bold text-ink">{officers.bidang.length}</dd>
                </dl>
                <dl className="space-y-1">
                  <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-ink/45">Nilai Inti</dt>
                  <dd className="font-display text-card font-bold text-ink">{profile.about.values.length}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-paper" aria-labelledby="about-vision-title">
        <div className="container-wide">
          <p className="eyebrow">VISI &amp; MISI</p>
          <h2
            id="about-vision-title"
            className="mt-4 font-display text-section font-bold uppercase leading-[1.0]"
          >
            Arah
            <br />
            <span className="font-serif font-medium italic text-osis">kita.</span>
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-2" data-reveal>
            <div>
              <h3 className="font-display text-card font-bold leading-tight text-ink">Visi</h3>
              <p className="mt-4 font-sans text-lead text-ink/65">{profile.about.vision}</p>
            </div>
            <div>
              <h3 className="font-display text-card font-bold leading-tight text-ink">Misi</h3>
              <ol className="mt-4 space-y-4 font-sans text-sm leading-relaxed">
                {profile.about.mission.map((m, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="shrink-0 plate text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-ink/65">{m}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-ink on-ink" aria-labelledby="about-values-title">
        <div className="container-wide">
          <p className="eyebrow text-cream/55">NILAI INTI</p>
          <h2
            id="about-values-title"
            className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream"
          >
            Prinsip
            <br />
            <span className="font-serif font-medium italic text-butter">kami.</span>
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            {profile.about.values.map((v, i) => (
              <li key={v} className="relative group">
                <span className="plate text-cream/25">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-2 font-display text-card font-bold leading-tight text-cream group-hover:text-butter transition-colors">
                  {v}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section surface-paper">
        <div className="container-wide text-center">
          <p className="eyebrow">BERGABUNG</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0]">
            Siap
            <br />
            <span className="font-serif font-medium italic text-osis">berkontribusi?</span>
          </h2>
          <Link to="/kontak" className="btn btn-ink mt-8 inline-flex">
            Hubungi Kami
          </Link>
        </div>
      </section>
    </>
  )
}

export default About
