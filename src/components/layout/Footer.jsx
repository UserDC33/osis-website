import React from 'react'
import { Link } from 'react-router-dom'
import contact from '../../data/contact.json'
import profile from '../../data/profile.json'
import { Instagram, Youtube, Music } from 'lucide-react'

const NAV = [
  { label: 'Tentang', to: '/tentang' },
  { label: 'Struktur', to: '/struktur' },
  { label: 'Program', to: '/program' },
  { label: 'Berita', to: '/berita' },
  { label: 'Galeri', to: '/galeri' },
  { label: 'Kontak', to: '/kontak' },
]

const PIN = 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z'
const PHONE = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'
const MAIL = 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'
const ARROW = 'M7 17L17 7M9 7h8v8'

const Icon = ({ d, className = 'h-5 w-5' }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
)

function Footer() {
  const { school, osis } = contact

  return (
    <footer className="surface-charcoal relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" aria-hidden="true" />

      <div className="container-wide relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">

          <div className="lg:col-span-5">
            <img
              src="/osis-website/logo.svg"
              alt={`Logo OSIS ${school.name}`}
              className="h-12 w-auto"
            />
            <p className="eyebrow mt-5">Sekretariat OSIS</p>
            <h2 className="mt-3 font-display text-hero-sm font-bold text-cream">
              Satu sekolah,
              <br />
              satu <span className="font-serif font-medium italic text-osis">gerakan.</span>
            </h2>
            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-cream/60">
              {profile.tagline} — {school.name}. Terbuka untuk aspirasi, kolaborasi, dan ide dari
              seluruh siswa.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={`https://instagram.com/${osis.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 transition-colors hover:text-osis"
                aria-label="Instagram OSIS"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 transition-colors hover:text-osis"
                aria-label="TikTok OSIS"
              >
                <Music className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 transition-colors hover:text-osis"
                aria-label="YouTube OSIS"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="plate text-cream/50">Navigasi</p>
            <ul className="mt-5 space-y-0">
              {NAV.map((item) => (
                <li key={item.to} className="border-b border-cream/10 last:border-b-0">
                  <Link
                    to={item.to}
                    className="group flex items-center justify-between py-3 font-grotesk text-sm font-medium uppercase tracking-[0.1em] text-cream/70 transition-colors hover:text-osis"
                  >
                    {item.label}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <path d={ARROW} />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="plate text-cream/50">Kontak</p>
            <ul className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-cream/70">
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-osis">
                  <Icon d={PIN} />
                </span>
                <span>{school.address}</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-osis">
                  <Icon d={PHONE} />
                </span>
                <a href={`tel:${school.phone.replace(/[^0-9+]/g, '')}`} className="transition-colors hover:text-osis">
                  {school.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-osis">
                  <Icon d={MAIL} />
                </span>
                <a href={`mailto:${osis.email}`} className="transition-colors hover:text-osis">
                  {osis.email}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-osis">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z" />
                    <path d="M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                    <path d="M17.5 6.5h.01" />
                  </svg>
                </span>
                <a
                  href={`https://instagram.com/${osis.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-osis"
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

        <div className="mt-6 flex flex-col gap-3 border-t border-cream/15 pt-6 font-grotesk text-micro font-medium uppercase tracking-[0.16em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2024/2025 OSIS {school.name}
          </p>
          <p className="flex items-center gap-4">
            <span>Dikelola oleh pengurus OSIS</span>
            <span className="h-2.5 w-px bg-cream/20" aria-hidden="true" />
            <span>Jakarta Timur</span>
          </p>
        </div>

        {/* Halftone Wordmark Footer addition */}
        <div className="mt-6 flex flex-col gap-3 border-t border-cream/15 pt-6 font-grotesk text-micro font-medium uppercase tracking-[0.16em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">Halftone Wordmark Footer · @kedhareswer</p>
          <p className="text-sm text-cream/65">https://21st.dev/@kedhareswer/components/halftone-wordmark-footer</p>
          <p className="mt-2 text-cream/55"># Personal taste</p>
          <p className="text-sm text-cream/55">Personal · v2</p>
          <ul className="list-disc list-inside text-cream/65 sm:text-sm">
            <li className="text-sm">Plane https://21st.dev/community/sites/plane.so</li>
            <li className="text-sm">Vercel https://21st.dev/community/sites/vercel.com</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer