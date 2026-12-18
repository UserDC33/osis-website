import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, Instagram } from 'lucide-react'
import contactData from '../../data/contact.json'

const { school, osis } = contactData
const isPlaceholder = (value) => typeof value === 'string' && value.trim().startsWith('[')

function ContactCta() {
  return (
    <section className="surface-osis section">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow" data-reveal>
              Kontak
            </p>
            <h2
              className="mt-4 font-display text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.86] tracking-[-0.03em]"
              data-reveal
              data-delay="1"
            >
              LET&apos;S MAKE
              <br />
              SOMETHING
              <br />
              <span className="font-serif italic">happen.</span>
            </h2>
          </div>

          <div className="lg:col-span-4" data-reveal data-delay="2">
            <p className="font-sans text-base leading-relaxed text-ink/75">
              Ada ide, usulan kegiatan, atau ingin berkolaborasi? OSIS terbuka untuk semua siswa
              SMA Angkasa 1 Jakarta.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/kontak" className="btn-sticker btn-ink">
                Kirim Pesan
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              {!isPlaceholder(osis.instagram) && (
                <a
                  href={`https://instagram.com/${String(osis.instagram).replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sticker btn-cream"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t-2 border-ink/30 pt-8 sm:grid-cols-3" data-reveal>
          <div className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Alamat
              </p>
              <address className="mt-1 font-sans text-sm not-italic leading-snug text-ink/85">
                {school.address}
              </address>
            </div>
          </div>
          <div className="flex gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="min-w-0">
              <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Email
              </p>
              {isPlaceholder(school.email) ? (
                <p className="mt-1 truncate font-sans text-sm text-ink/85">{school.email}</p>
              ) : (
                <a
                  href={`mailto:${school.email}`}
                  className="mt-1 block truncate font-sans text-sm text-ink/85 underline decoration-2 underline-offset-2"
                >
                  {school.email}
                </a>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Telepon
              </p>
              {isPlaceholder(school.phone) ? (
                <p className="mt-1 font-sans text-sm text-ink/85">{school.phone}</p>
              ) : (
                <a
                  href={`tel:${school.phone}`}
                  className="mt-1 block font-sans text-sm text-ink/85 underline decoration-2 underline-offset-2"
                >
                  {school.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCta
