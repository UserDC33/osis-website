import React, { useState } from 'react'
import contact from '../data/contact.json'

const { school, osis, mapsEmbed } = contact

const SUBJECTS = {
  usulan: 'Usulan Program',
  kolaborasi: 'Kolaborasi',
  media: 'Media & Dokumentasi',
  lainnya: 'Lainnya',
}

function Contact() {
  const [status, setStatus] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const targetEmail = String(osis.email).startsWith('[') ? '' : osis.email

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!targetEmail) {
      setStatus('unavailable')
      return
    }
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(
      `[Website OSIS] ${SUBJECTS[form.subject] || 'Pesan'} — ${form.name}`
    )}&body=${encodeURIComponent(
      `Nama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`
    window.location.href = mailto
    setStatus('sent')
  }

  const isPlaceholder = (v) => String(v).startsWith('[')

  return (
    <>
      <section className="section surface-paper" aria-labelledby="contact-title">
        <div className="container-wide py-10 lg:py-16">
          <p className="eyebrow">HUBUNGI KAMI</p>
          <h1
            id="contact-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92]"
          >
            Mari
            <br />
            <span className="font-serif font-medium italic text-osis">berkolaborasi.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-ink/65">
            Punya ide, masukan, atau ingin bergabung? Kami terbuka untuk diskusi. Kirim
            pesan melalui formulir atau datang langsung ke sekretariat.
          </p>
        </div>
      </section>

      <section className="section surface-cream" aria-labelledby="contact-info-title">
        <div className="container-wide">
          <h2
            id="contact-info-title"
            className="font-display text-section font-bold uppercase leading-[1.0]"
          >
            Informasi
            <br />
            <span className="font-serif font-medium italic text-osis">kontak.</span>
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-3" data-reveal>
            <div className="space-y-5">
              <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ink/40">
                Sekretariat
              </p>
              <address className="not-italic font-sans text-sm leading-relaxed text-ink/65 space-y-2">
                <p>{school.name}</p>
                <p>{school.address}</p>
              </address>
            </div>

            <div className="space-y-5 border-l border-ink/10 pl-6 lg:border-l-0 lg:border-t lg:pt-6 lg:pl-0">
              <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ink/40">
                Telepon &amp; Email
              </p>
              <dl className="space-y-4 font-sans text-sm leading-relaxed">
                <div>
                  <dt className="font-medium uppercase tracking-[0.18em] text-ink">Telepon</dt>
                  <dd className="mt-1 text-ink/65">
                    {isPlaceholder(school.phone) ? (
                      <span className="font-display text-card font-bold text-ink">{school.phone}</span>
                    ) : (
                      <a
                        href={`tel:${school.phone.replace(/[^0-9+]/g, '')}`}
                        className="hover:text-osis transition-colors"
                      >
                        {school.phone}
                      </a>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium uppercase tracking-[0.18em] text-ink">Email OSIS</dt>
                  <dd className="mt-1 text-ink/65">
                    {isPlaceholder(osis.email) ? (
                      <span className="font-display text-card font-bold text-ink">{osis.email}</span>
                    ) : (
                      <a
                        href={`mailto:${osis.email}`}
                        className="hover:text-osis transition-colors"
                      >
                        {osis.email}
                      </a>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-5 border-l border-ink/10 pl-6 lg:border-l-0 lg:border-t lg:pt-6 lg:pl-0">
              <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ink/40">
                Media Sosial
              </p>
              <ul className="space-y-3 font-sans text-sm">
                <li>
                  {isPlaceholder(osis.instagram) ? (
                    <span className="font-display text-card font-bold text-ink">{osis.instagram}</span>
                  ) : (
                    <a
                      href={`https://instagram.com/${osis.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-osis transition-colors"
                    >
                      {osis.instagram}
                    </a>
                  )}
                </li>
                {osis.facebook && !isPlaceholder(osis.facebook) ? (
                  <li>
                    <a
                      href={`https://facebook.com/${osis.facebook.replace(/\s+/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-osis transition-colors"
                    >
                      {osis.facebook}
                    </a>
                  </li>
                ) : null}
                {osis.twitter && !isPlaceholder(osis.twitter) ? (
                  <li>
                    <a
                      href={`https://twitter.com/${osis.twitter.replace('@', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-osis transition-colors"
                    >
                      {osis.twitter}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-paper" aria-labelledby="contact-form-title">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="contact-form-title"
                className="font-display text-section font-bold uppercase leading-[1.0]"
              >
                Kirim
                <br />
                <span className="font-serif font-medium italic text-osis">pesan.</span>
              </h2>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5" data-reveal>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block font-sans text-[10px] uppercase tracking-[0.18em] text-ink/50 mb-1.5">
                      Nama Lengkap
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="field"
                      placeholder="Nama Anda"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-sans text-[10px] uppercase tracking-[0.18em] text-ink/50 mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="field"
                      placeholder="email@contoh.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block font-sans text-[10px] uppercase tracking-[0.18em] text-ink/50 mb-1.5">
                    Subjek
                  </label>
                  <select
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="field"
                  >
                    <option value="">Pilih subjek</option>
                    <option value="usulan">Usulan Program</option>
                    <option value="kolaborasi">Kolaborasi</option>
                    <option value="media">Media & Dokumentasi</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-sans text-[10px] uppercase tracking-[0.18em] text-ink/50 mb-1.5">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="field resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>

                <button type="submit" className="btn btn-ink w-full sm:w-auto">
                  Kirim Pesan
                </button>

                {status === 'sent' && (
                  <p className="font-sans text-sm text-ink/65" role="status">
                    Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi. Jika tidak
                    terbuka, kirim langsung ke{' '}
                    <a href={`mailto:${osis.email}`} className="link-line text-osis">
                      {osis.email}
                    </a>
                    .
                  </p>
                )}
                {status === 'unavailable' && (
                  <p className="font-sans text-sm text-ink/65" role="status">
                    Alamat email OSIS belum diatur. Silakan hubungi sekretariat melalui telepon.
                  </p>
                )}
              </form>
            </div>

            <div className="lg:col-span-5 relative" data-reveal data-delay="1">
              <div className="aspect-[4/3] w-full overflow-hidden frame">
                <iframe
                  src={mapsEmbed}
                  title="Lokasi SMA Angkasa 1 Jakarta"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.18em] text-ink/40">
                SMA Angkasa 1 Jakarta — Jl. Trikora Raya No.1 Halim Perdanakusuma
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-ink on-ink">
        <div className="container-wide text-center">
          <p className="eyebrow text-cream/55">TERIMA KASIH</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Menunggu
            <br />
            <span className="font-serif font-medium italic text-butter">kabar dari Anda.</span>
          </h2>
        </div>
      </section>
    </>
  )
}

export default Contact
