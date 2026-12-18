import React from 'react'
import MediaFrame from '../components/ui/MediaFrame'
import officersData from '../data/officers.json'
import contactData from '../data/contact.json'

const period = '2024/2025'
const CORE = ['ketua', 'wakil', 'sekretaris', 'bendahara']
const TONES = [0, 2, 1, 3, 4]

function PersonCard({ person, tone, large = false }) {
  return (
    <article
      className={`card-sticker overflow-hidden ${large ? 'bg-aqua' : 'bg-cream'}`}
      data-reveal
    >
      <MediaFrame
        src={person.photo}
        alt={`Foto ${person.name}`}
        label={person.position}
        tone={tone}
        className={`${large ? 'aspect-[4/5]' : 'aspect-square'} w-full border-b-2 border-ink`}
      />
      <div className="p-4">
        <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
          {person.position}
        </p>
        <h3 className={`mt-1.5 font-display leading-tight ${large ? 'text-xl' : 'text-base'}`}>
          {person.name}
        </h3>
        {person.bio ? (
          <p className="mt-2 line-clamp-2 font-sans text-[12px] leading-snug text-ink/60">
            {person.bio}
          </p>
        ) : null}
      </div>
    </article>
  )
}

function Structure() {
  const schoolName = contactData.school.name

  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-14 sm:py-20">
          <p className="eyebrow" data-reveal>
            Struktur Organisasi
          </p>
          <h1
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,5.75rem)] leading-[0.9] tracking-[-0.03em]"
            data-reveal
            data-delay="1"
          >
            Orang-orang di{' '}
            <span className="font-serif italic text-osis">balik layar.</span>
          </h1>
          <p
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75"
            data-reveal
            data-delay="2"
          >
            Kepengurusan OSIS {schoolName} periode {period}. Nama dan foto pengurus akan
            diperbarui setelah data resmi tersedia.
          </p>
        </div>
      </section>

      <section className="surface-cream section border-b-2 border-ink">
        <div className="container-wide">
          <h2 className="font-display text-section" data-reveal>
            Pengurus inti
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE.map((key, i) =>
              officersData[key] ? (
                <PersonCard
                  key={key}
                  person={officersData[key]}
                  tone={TONES[i]}
                  large
                />
              ) : null
            )}
          </div>
        </div>
      </section>

      <section className="surface-cream pb-16 sm:pb-24">
        <div className="container-wide space-y-14">
          {(officersData.bidang || []).map((bidang, index) => (
            <div key={bidang.name} data-reveal>
              <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-3">
                <div>
                  <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
                    Bidang 0{index + 1}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl">{bidang.name}</h3>
                </div>
                <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
                  {(bidang.anggota?.length || 0) + 1} orang
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <PersonCard person={bidang.koordinator} tone={index + 1} />
                {(bidang.anggota || []).map((anggota, i) => (
                  <PersonCard
                    key={`${bidang.name}-${i}`}
                    person={{
                      ...anggota,
                      position: anggota.position || `Anggota ${bidang.name}`,
                    }}
                    tone={index + i + 2}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Structure
