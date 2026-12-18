import React from 'react'
import { Link } from 'react-router-dom'
import MediaFrame from '../ui/MediaFrame'

function AboutTeaser() {
  return (
    <section className="section surface-paper" aria-labelledby="about-teaser-title">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <MediaFrame
              plate="02 / TENTANG"
              caption="Foto: Upacara Pembukaan Periode 2024"
              className="aspect-[3/4] w-full"
            />
            <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.18em] text-ink/40">
              Dokumentasi OSIS — Periode 2024/2025
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="eyebrow">TENTANG KAMI</p>
              <h2
                id="about-teaser-title"
                className="mt-4 font-display text-section font-bold uppercase leading-[1.0]"
              >
                Lebih dari sekadar
                <br />
                <span className="font-serif font-medium italic text-osis">organisasi.</span>
              </h2>
              <p className="mt-6 font-sans text-lead max-w-[480px] text-ink/65">
                OSIS SMA Angkasa 1 Jakarta adalah wadah pengembangan potensi siswa melalui
                kegiatan akademik, kesenian, olahraga, kepemimpinan, dan pengabdian masyarakat.
                Kami bergerak dengan prinsip kolaborasi, transparansi, dan dampak nyata.
              </p>
            </div>

            <div className="mt-10 space-y-5" data-reveal>
              <dl className="space-y-5 font-sans text-sm leading-relaxed">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                  <dt className="shrink-0 font-medium uppercase tracking-[0.18em] text-ink">Visi</dt>
                  <dd className="text-ink/65">
                    Menjadi organisasi siswa unggul dalam prestasi, karakter, dan kontribusi
                    positif bagi sekolah serta masyarakat.
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                  <dt className="shrink-0 font-medium uppercase tracking-[0.18em] text-ink">Misi</dt>
                  <dd className="text-ink/65">
                    Mengembangkan potensi, membangun karakter, memfasilitasi kreativitas,
                    menjalin harmoni.
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                  <dt className="shrink-0 font-medium uppercase tracking-[0.18em] text-ink">Nilai</dt>
                  <dd className="text-ink/65">
                    Integritas · Disiplin · Kreativitas · Kolaborasi · Kepedulian · Inovasi
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 rule" data-reveal data-delay="1" />
            <Link to="/tentang" className="link-line mt-6" data-reveal data-delay="2">
              Baca selengkapnya
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutTeaser
