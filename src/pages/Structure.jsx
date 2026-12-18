import React from 'react'
import officers from '../data/officers.json'
import MediaFrame from '../components/ui/MediaFrame'

const CORE = ['ketua', 'wakil', 'sekretaris', 'bendahara']

function Structure() {
  return (
    <>
      <section className="section surface-paper" aria-labelledby="structure-title">
        <div className="container-wide py-10 lg:py-16">
          <p className="eyebrow">STRUKTUR ORGANISASI</p>
          <h1
            id="structure-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92]"
          >
            Pengurus
            <br />
            <span className="font-serif font-medium italic text-osis">periode 2024/2025.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-ink/65">
            Struktur organisasi yang transparan, kolaboratif, dan terbuka untuk aspirasi
            seluruh siswa SMA Angkasa 1 Jakarta.
          </p>
        </div>
      </section>

      <section className="section surface-paper" aria-labelledby="structure-core-title">
        <div className="container-wide">
          <h2
            id="structure-core-title"
            className="font-display text-section font-bold uppercase leading-[1.0]"
          >
            Inti
            <br />
            <span className="font-serif font-medium italic text-osis">kepemimpinan.</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE.map((key, i) => {
              const o = officers[key]
              return (
                <article
                  key={key}
                  className="relative"
                  data-reveal
                  data-delay={String(i + 1)}
                >
                  <div className="relative aspect-[3/4]">
                    <MediaFrame
                      src={o.photo}
                      alt={o.name}
                      plate={String(i + 1).padStart(2, '0')}
                      caption={o.position}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <p className="font-display text-card font-bold leading-tight text-ink">
                      {o.name}
                    </p>
                    <p className="mt-1 font-sans text-sm text-ink/55">{o.position}</p>
                    <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.18em] text-ink/40">
                      Periode {o.period}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {officers.bidang && officers.bidang.length > 0 ? (
        officers.bidang.map((bid, bi) => (
          <section
            key={bid.name}
            className={`${bi % 2 === 0 ? 'surface-paper' : 'surface-cream'} section`}
            aria-labelledby={`division-${bid.name.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <div className="container-wide">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="eyebrow">BIDANG</p>
                  <h2
                    id={`division-${bid.name.replace(/\s+/g, '-').toLowerCase()}`}
                    className="mt-4 font-display text-section font-bold uppercase leading-[1.0]"
                  >
                    {bid.name}
                  </h2>
                  <p className="mt-5 font-sans text-lead text-ink/65">
                    {bid.koordinator.bio}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <div className="relative aspect-[3/4]" data-reveal>
                    <MediaFrame
                      src={bid.koordinator.photo}
                      alt={bid.koordinator.name}
                      plate="KD"
                      caption="Koordinator"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <p className="font-display text-card font-bold leading-tight text-ink">
                      {bid.koordinator.name}
                    </p>
                    <p className="mt-1 font-sans text-sm text-ink/55">Koordinator</p>
                  </div>
                </div>

                <div className="lg:col-span-4" data-reveal data-delay="1">
                  <h3 className="font-display text-card font-bold leading-tight text-ink">
                    Anggota Bidang
                  </h3>
                  <ul className="mt-6 space-y-4 font-sans text-sm">
                    {bid.anggota.map((a, ai) => (
                      <li
                        key={ai}
                        className="flex items-center gap-4 py-2 border-b border-ink/10 last:border-b-0"
                      >
                        <span className="plate text-ink/30">{String(ai + 1).padStart(2, '0')}</span>
                        <span className="text-ink/65">{a.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ))
      ) : (
        <section className="section surface-paper">
          <div className="container-wide text-center">
            <p className="font-sans text-lead text-ink/55">
              Data struktur organisasi sedang disiapkan.
            </p>
          </div>
        </section>
      )}

      <section className="section surface-ink on-ink">
        <div className="container-wide text-center">
          <p className="eyebrow text-cream/55">KONTAK</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Hubungi
            <br />
            <span className="font-serif font-medium italic text-butter">pengurus.</span>
          </h2>
          <a href="/kontak" className="btn btn-cream mt-8 inline-flex">
            Kirim Pesan
          </a>
        </div>
      </section>
    </>
  )
}

export default Structure
