import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import contactData from '../../data/contact.json'
import profileData from '../../data/profile.json'

const { school, osis } = contactData

const QUICK_LINKS = [
  { to: '/tentang', label: 'Tentang Kami' },
  { to: '/struktur', label: 'Struktur Organisasi' },
  { to: '/program', label: 'Program Kerja' },
  { to: '/berita', label: 'Berita' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kontak', label: 'Kontak' },
]

const isPlaceholder = (value) => typeof value === 'string' && value.trim().startsWith('[')

function Footer() {
  return (
    <footer className="surface-ink border-t-2 border-ink">
      <div className="container-wide pt-14 sm:pt-20">
        <div className="grid gap-10 border-b-2 border-cream/15 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream bg-cream">
                <img src="/osis-website/logo.svg" alt="" className="h-7 w-7 object-contain" />
              </span>
              <div className="leading-none">
                <p className="font-display text-lg text-cream">OSIS</p>
                <p className="mt-1 font-grotesk text-[9px] font-bold uppercase tracking-[0.2em] text-cream/60">
                  {school.name}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-cream/70">
              {profileData.organizationName} — {profileData.tagline}. Wadah siswa untuk berkarya,
              berkolaborasi, dan menciptakan perubahan positif di sekolah.
            </p>
            <div className="mt-5 flex gap-2">
              {!isPlaceholder(osis.instagram) && (
                <a
                  href={`https://instagram.com/${String(osis.instagram).replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream text-cream transition hover:bg-osis hover:text-ink"
                  aria-label={`Instagram ${osis.instagram}`}
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {!isPlaceholder(osis.facebook) && (
                <a
                  href={`https://facebook.com/${osis.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream text-cream transition hover:bg-osis hover:text-ink"
                  aria-label={`Facebook ${osis.facebook}`}
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
              {!isPlaceholder(osis.email) && (
                <a
                  href={`mailto:${osis.email}`}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream text-cream transition hover:bg-osis hover:text-ink"
                  aria-label={`Email ${osis.email}`}
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-grotesk text-[10px] font-bold uppercase tracking-[0.24em] text-osis">
              Jelajahi
            </h2>
            <ul className="mt-5 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 font-sans text-sm text-cream/75 transition-colors hover:text-cream"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School info */}
          <div>
            <h2 className="font-grotesk text-[10px] font-bold uppercase tracking-[0.24em] text-osis">
              Sekolah
            </h2>
            <ul className="mt-5 space-y-4 font-sans text-sm text-cream/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                <address className="not-italic leading-relaxed">{school.address}</address>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                {isPlaceholder(school.phone) ? (
                  <span>{school.phone}</span>
                ) : (
                  <a href={`tel:${school.phone}`} className="hover:text-cream">
                    {school.phone}
                  </a>
                )}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                {isPlaceholder(school.email) ? (
                  <span>{school.email}</span>
                ) : (
                  <a href={`mailto:${school.email}`} className="break-all hover:text-cream">
                    {school.email}
                  </a>
                )}
              </li>
            </ul>
          </div>

          {/* CTA / social */}
          <div>
            <h2 className="font-grotesk text-[10px] font-bold uppercase tracking-[0.24em] text-osis">
              Terhubung
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed text-cream/70">
              Punya ide, pertanyaan, atau ingin berkolaborasi dengan OSIS? Kirim pesan — kami
              terbuka untuk semua siswa.
            </p>
            <Link to="/kontak" className="btn-sticker btn-osis mt-5">
              Hubungi Kami
            </Link>
          </div>
        </div>

        {/* Giant decorative wordmark */}
        <div className="select-none overflow-hidden py-6" aria-hidden="true">
          <p className="whitespace-nowrap font-display text-[clamp(2.4rem,10.5vw,8.5rem)] leading-[0.85] tracking-tight text-cream/10">
            OSIS ANGKASA 1
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t-2 border-cream/15 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-cream/50">
            © {new Date().getFullYear()} {profileData.organizationName}
          </p>
          <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-cream/50">
            Dibuat oleh siswa, untuk siswa.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
