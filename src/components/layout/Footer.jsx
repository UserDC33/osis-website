import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import contact from '../../data/contact.json'
import profile from '../../data/profile.json'

const NAV = [
  { label: 'Tentang', to: '/tentang' },
  { label: 'Struktur', to: '/struktur' },
  { label: 'Program', to: '/program' },
  { label: 'Berita', to: '/berita' },
  { label: 'Galeri', to: '/galeri' },
  { label: 'Kontak', to: '/kontak' },
]

function Footer() {
  const year = new Date().getFullYear()
  const { school, osis } = contact

  return (
    <footer className="on-ink surface-ink">
      <div className="container-wide pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-cream/55">Sekretariat OSIS</p>
            <h2 className="mt-5 font-display text-[2rem] font-bold leading-[0.95] tracking-[-0.035em] text-cream sm:text-[2.6rem]">
              Satu sekolah,
              <br />
              satu <span className="font-serif font-medium italic text-butter">gerakan.</span>
            </h2>
            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-cream/60">
              {profile.tagline} — {school.name}. Terbuka untuk aspirasi, kolaborasi, dan ide dari
              seluruh siswa.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-cream/40">
              Navigasi
            </p>
            <ul className="mt-5 space-y-0">
              {NAV.map((item) => (
                <li key={item.to} className="border-b border-cream/10 last:border-b-0">
                  <Link
                    to={item.to}
                    className="group flex items-center justify-between py-2.5 font-sans text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-70" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-cream/40">
              Kontak
            </p>
            <ul className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-cream/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                <span>{school.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                <a href={`tel:${school.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-cream">
                  {school.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                <a href={`mailto:${osis.email}`} className="hover:text-cream">
                  {osis.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-osis" />
                <a
                  href={`https://instagram.com/${osis.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cream"
                >
                  {osis.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 select-none border-t border-cream/15 pt-6">
          <p
            className="font-display text-[15vw] font-bold uppercase leading-[0.8] tracking-[-0.05em] text-cream/10 lg:text-[10rem]"
            aria-hidden="true"
          >
            Angkasa 1
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-cream/15 pt-6 font-sans text-[10px] uppercase tracking-[0.18em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} OSIS {school.name}
          </p>
          <p className="flex items-center gap-4">
            <span>Dikelola oleh pengurus OSIS</span>
            <span className="h-2.5 w-px bg-cream/20" aria-hidden="true" />
            <span>Jakarta Timur</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
