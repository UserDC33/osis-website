import React from 'react'
import { Link } from 'react-router-dom'
import contact from '../../data/contact.json'

function ContactCta() {
  const { school, osis } = contact

  return (
    <section className="surface-charcoal" aria-labelledby="contact-cta-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow text-cream/55">HUBUNGI KAMI</p>
            <h2
              id="contact-cta-title"
              className="mt-4 font-display text-hero font-bold uppercase leading-[0.92] text-cream"
            >
              Mari
              <br />
              <span className="font-serif font-medium italic text-yellow">berkolaborasi.</span>
            </h2>
            <p className="mt-6 max-w-xl font-sans text-lead text-cream/60">
              Punya ide, masukan, atau ingin bergabung? Kami terbuka untuk diskusi. Kirim
              pesan atau datang langsung ke sekretariat.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal data-delay="1">
              <div className="relative flex flex-col gap-2 before:absolute before:top-0 before:right-0 before:h-full before:w-px before:bg-cream/10 sm:before:block lg:before:hidden last:before:hidden">
                <p className="font-grotesk text-micro uppercase tracking-[0.22em] text-cream/40">
                  Sekretariat
                </p>
                <address className="not-italic font-sans text-sm leading-relaxed text-cream/70">
                  {school.address}
                </address>
              </div>
              <div className="relative flex flex-col gap-2 before:absolute before:top-0 before:right-0 before:h-full before:w-px before:bg-cream/10 sm:before:block lg:before:hidden last:before:hidden">
                <p className="font-grotesk text-micro uppercase tracking-[0.22em] text-cream/40">
                  Telepon &amp; Email
                </p>
                <a
                  href={`tel:${school.phone.replace(/[^0-9+]/g, '')}`}
                  className="font-sans text-sm text-cream/70 hover:text-cream transition-colors"
                >
                  {school.phone}
                </a>
                <a
                  href={`mailto:${osis.email}`}
                  className="font-sans text-sm text-cream/70 hover:text-cream transition-colors"
                >
                  {osis.email}
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-grotesk text-micro uppercase tracking-[0.22em] text-cream/40">
                  Media Sosial
                </p>
                <a
                  href={`https://instagram.com/${osis.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans text-sm text-cream/70 hover:text-cream transition-colors"
                >
                  {osis.instagram}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 lg:col-span-5 lg:mt-0" data-reveal data-delay="1">
            <Link to="/kontak" className="btn-sticker btn-sticker-cream w-full lg:w-auto">
              Kirim Pesan Sekarang
            </Link>
            <p className="mt-6 font-grotesk text-micro uppercase tracking-[0.18em] text-cream/40">
              Atau kunjungi sekretariat Senin–Jumat, 08.00–14.00 WIB
            </p>
          </div>
        </div>

        <div className="mt-16 rule-cream" data-reveal data-delay="2" aria-hidden="true" />
      </div>
    </section>
  )
}

export default ContactCta
