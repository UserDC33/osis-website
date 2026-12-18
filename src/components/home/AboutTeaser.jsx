import React from 'react'
import { Link } from 'react-router-dom'
import MediaFrame from '../ui/MediaFrame'
import profile from '../../data/profile.json'

function AboutTeaser() {
  return (
    <section className="surface-cream" aria-labelledby="about-teaser-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 relative" data-reveal>
            <MediaFrame
              plate="02 / TENTANG"
              caption="Foto: Upacara Pembukaan Periode 2024/2025"
              className="aspect-[3/4] w-full"
            />
            <p className="mt-3 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/40">
              Dokumentasi OSIS — Periode 2024/2025
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div data-reveal>
              <p className="eyebrow">TENTANG KAMI</p>
              <h2
                id="about-teaser-title"
                className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
              >
                Lebih dari sekadar
                <br />
                <span className="font-serif font-medium italic text-osis">organisasi.</span>
              </h2>
              <p className="mt-6 font-sans text-lead max-w-[480px] text-charcoal/65">
                OSIS SMA Angkasa 1 Jakarta adalah wadah pengembangan potensi siswa melalui
                kegiatan akademik, kesenian, olahraga, kepemimpinan, dan pengabdian masyarakat.
                Kami bergerak dengan prinsip kolaborasi, transparansi, dan dampak nyata.
              </p>
            </div>

            <div className="mt-10 space-y-5" data-reveal data-delay="1">
              <dl className="space-y-5 font-sans text-sm leading-relaxed">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                  <dt className="shrink-0 font-medium uppercase tracking-[0.18em] text-charcoal">Visi</dt>
                  <dd className="text-charcoal/65">
                    Menjadi organisasi siswa unggul dalam prestasi, karakter, dan kontribusi
                    positif bagi sekolah serta masyarakat.
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                  <dt className="shrink-0 font-medium uppercase tracking-[0.18em] text-charcoal">Misi</dt>
                  <dd className="text-charcoal/65">
                    Mengembangkan potensi, membangun karakter, memfasilitasi kreativitas,
                    menjalin harmoni.
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                  <dt className="shrink-0 font-medium uppercase tracking-[0.18em] text-charcoal">Nilai</dt>
                  <dd className="text-charcoal/65">
                    Integritas · Disiplin · Kreativitas · Kolaborasi · Kepedulian · Inovasi
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 rule-cream" data-reveal data-delay="2" />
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
