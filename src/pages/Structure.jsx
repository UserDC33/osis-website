import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import officers from '../data/officers.json'

/* ---------------------------------------------------------------------------
   Data — MPK core, OSIS core, 8 Seksi Bidang. No names shown on this page,
   only jabatan + portrait slot.
--------------------------------------------------------------------------- */
const OSIS_KEYS = ['ketua', 'wakil', 'sekretaris', 'sekretaris2', 'bendahara', 'bendahara2']
const OSIS_CORE = OSIS_KEYS.map((key) => officers[key])
const MPK = officers.mpk || []
const BIDANG = officers.bidang || []

const TOTAL = MPK.length + OSIS_CORE.length + BIDANG.reduce((n, b) => n + b.members.length, 0)

/* Continuous yearbook plate numbers: MPK 01–05, OSIS inti 06–11, bidang 12–51. */
const plate = (n) => String(n).padStart(2, '0')

/* ---------------------------------------------------------------------------
   Portrait — 3:4. Real photo when `image` is set, silhouette while null.
--------------------------------------------------------------------------- */
function Portrait({ image, alt }) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(image) && !failed

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden border border-charcoal/30 bg-sky">
      {showImage ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 300 400"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={`Foto portrait ${alt} belum tersedia`}
        >
          <rect width="300" height="400" fill="rgb(var(--c-sky))" />
          <circle cx="150" cy="150" r="104" fill="none" stroke="rgb(var(--c-charcoal) / 0.12)" />
          <g fill="rgb(var(--c-charcoal) / 0.26)">
            <circle cx="150" cy="140" r="52" />
            <rect x="128" y="180" width="44" height="94" rx="16" />
            <path d="M22 400C22 322 74 280 126 266h48c52 14 104 56 104 134Z" />
          </g>
        </svg>
      )}
    </div>
  )
}

/* Portrait + plate number + jabatan — the yearbook caption block. */
function MemberCard({ image, label, number }) {
  return (
    <article className="flex h-full flex-col">
      <Portrait image={image} alt={label} />
      <div className="mt-3 flex flex-1 flex-col items-center text-center">
        <span className="font-grotesk text-[10px] font-bold uppercase leading-none tracking-[0.24em] text-osis">
          {number}
        </span>
        <h3 className="mt-2 font-display text-[14px] font-bold uppercase leading-[1.15] text-charcoal sm:text-[16px]">
          {label}
        </h3>
      </div>
    </article>
  )
}

/* Big serif numeral + section title + right-hand note. */
function SectionHead({ id, number, title, note }) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-charcoal/20 pb-4" data-reveal>
      <div className="flex items-baseline gap-3 sm:gap-4">
        <span className="font-serif text-2xl italic leading-none text-osis sm:text-3xl" aria-hidden="true">
          {number}
        </span>
        <h2 id={id} className="font-display text-2xl font-bold uppercase leading-none text-charcoal sm:text-3xl">
          {title}
        </h2>
      </div>
      <span className="hidden shrink-0 pb-0.5 font-grotesk text-[10px] uppercase tracking-[0.22em] text-charcoal/55 sm:block">
                {note}
              </span>
    </div>
  )
}

function Structure() {
  return (
    <div>
      {/* Masthead */}
      <header className="surface-sky border-b border-charcoal/10">
        <div className="container-wide pb-16 pt-12 sm:pb-20 sm:pt-16">
          <div
            className="flex items-center justify-between gap-4 border-b border-charcoal/20 pb-3 font-grotesk text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal/60"
            data-reveal
          >
            <span>OSIS SMA Angkasa 1 Jakarta</span>
            <span>Periode {officers.period}</span>
          </div>

          <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8" data-reveal>
              <p className="eyebrow">Struktur Organisasi</p>
              <h1 className="mt-5 font-display text-hero-sm font-bold uppercase leading-[0.9] text-charcoal">
                Susunan
                <br />
                <span className="font-serif font-medium italic normal-case text-osis">pengurus</span> MPK &amp; OSIS.
              </h1>
            </div>

            <div className="lg:col-span-4" data-reveal data-delay="1">
              <p className="font-sans text-base leading-relaxed text-charcoal/65">
                Susunan pengurus Majelis Perwakilan Kelas dan OSIS SMA Angkasa 1 Jakarta —
                hierarki lengkap, dari pimpinan inti hingga seksi bidang.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-charcoal/20 pt-4">
                <div>
                  <dt className="font-grotesk text-[10px] uppercase tracking-[0.22em] text-charcoal/50">
                    Pengurus
                  </dt>
                  <dd className="mt-1 font-display text-3xl font-bold leading-none text-charcoal">
                    {TOTAL}
                  </dd>
                </div>
                <div>
                  <dt className="font-grotesk text-[10px] uppercase tracking-[0.22em] text-charcoal/50">
                    Seksi Bidang
                  </dt>
                  <dd className="mt-1 font-display text-3xl font-bold leading-none text-charcoal">
                    {plate(BIDANG.length)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* ── MPK ── */}
      <section className="surface-cream" aria-labelledby="mpk">
        <div className="container-wide py-16 sm:py-20 lg:py-24">
          <SectionHead id="mpk" number="01" title="MPK" note="Majelis Perwakilan Kelas" />

          <div className="mt-12 flex flex-col items-center sm:mt-14">
            <div className="w-full max-w-[280px] sm:max-w-[300px]">
              <MemberCard image={MPK[0]?.image} label={MPK[0]?.position} number={plate(1)} />
            </div>

            <div className="h-10 w-px bg-charcoal/20" aria-hidden="true" />

            <div className="w-full max-w-[280px] sm:max-w-[300px]">
              <MemberCard image={MPK[1]?.image} label={MPK[1]?.position} number={plate(2)} />
            </div>

            <div className="h-8 w-px bg-charcoal/20" aria-hidden="true" />

            <div className="w-full max-w-4xl">
              <div className="h-px w-full bg-charcoal/20" aria-hidden="true" />
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:gap-x-6">
                {MPK.slice(2).map((m, i) => (
                  <MemberCard key={m.position} image={m.image} label={m.position} number={plate(3 + i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OSIS ── */}
      <section className="surface-cream border-t border-charcoal/10" aria-labelledby="osis">
        <div className="container-wide py-16 sm:py-20 lg:py-24">
          <SectionHead id="osis" number="02" title="OSIS" note="Organisasi Siswa Intra Sekolah" />

          {/* Inti OSIS — ketua menonjol, sisanya simetris */}
          <div className="mt-12 flex flex-col items-center sm:mt-14">
            <p className="font-serif text-lg italic text-charcoal/55" id="inti-osis">
              Pimpinan Inti
            </p>

            <div className="mt-6 w-full max-w-[240px] sm:max-w-[300px]">
              <MemberCard image={OSIS_CORE[0].image} label={OSIS_CORE[0].position} number={plate(6)} />
            </div>

            <div className="h-10 w-px bg-charcoal/20" aria-hidden="true" />

            <div className="w-full max-w-[280px] sm:max-w-[300px]">
                <MemberCard image={OSIS_CORE[1].image} label={OSIS_CORE[1].position} number={plate(7)} />
              </div>

            <div className="h-8 w-px bg-charcoal/20" aria-hidden="true" />

            <div className="w-full max-w-4xl">
              <div className="h-px w-full bg-charcoal/20" aria-hidden="true" />
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-6">
                {OSIS_CORE.slice(2).map((o, i) => (
                  <MemberCard key={o.position} image={o.image} label={o.position} number={plate(8 + i)} />
                ))}
              </div>
            </div>
          </div>

          {/* 8 Seksi Bidang */}
          <div className="mt-20 space-y-14 sm:mt-24 sm:space-y-16">
            {BIDANG.map((bid, bi) => (
              <section key={bid.name} aria-labelledby={`bidang-${bi}`}>
                <div
                  className="flex items-end justify-between gap-4 border-b border-charcoal/20 pb-3"
                  data-reveal
                >
                  <h3
                    id={`bidang-${bi}`}
                    className="font-display text-base font-bold uppercase leading-tight text-charcoal sm:text-lg"
                  >
                    <span className="text-charcoal/40">Seksi Bidang {bi + 1} —</span> {bid.name}
                  </h3>
                  <span className="hidden shrink-0 pb-0.5 font-grotesk text-[10px] uppercase tracking-[0.22em] text-charcoal/55 sm:block">
                                    {plate(bid.members.length)} Pengurus
                                  </span>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-5 lg:gap-x-6">
                  {bid.members.map((m, mi) => (
                    <MemberCard
                      key={`${bid.name}-${mi}`}
                      image={m.image}
                      label={m.role}
                      number={plate(12 + bi * bid.members.length + mi)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="surface-charcoal">
        <div className="container-wide py-16 text-center sm:py-20">
          <p className="eyebrow">Kontak</p>
          <h2 className="mt-4 font-display text-section-sm font-bold uppercase leading-[1.0] text-cream">
            Hubungi
            <br />
            <span className="font-serif font-medium italic normal-case text-yellow">pengurus.</span>
          </h2>
          <Link to="/kontak" className="btn-sticker btn-sticker-cream mt-8 inline-flex">
            Kirim Pesan
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Structure
