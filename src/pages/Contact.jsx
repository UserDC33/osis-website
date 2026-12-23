import React, { useState } from 'react'
import contact from '../data/contact.json'
import { Input } from '../components/ui/input'

const { school, osis, mapsEmbed } = contact

const SUBJECTS = {
  usulan: 'Usulan Program',
  kolaborasi: 'Kolaborasi',
  media: 'Media & Dokumentasi',
  lainnya: 'Lainnya',
}

const isPlaceholder = (v) => String(v).startsWith('[')

function Contact() {
  const [status, setStatus] = useState(null)
  const [form, setForm] = useState({ nama: '', email: '', subject: '', pesan: '' })
  const [errors, setErrors] = useState({})

  const targetEmail = isPlaceholder(osis.email) ? '' : osis.email

  const validate = () => {
    const newErrors = {}
    if (!form.nama.trim()) newErrors.nama = 'Nama wajib diisi'
    if (!form.email.trim()) newErrors.email = 'Email wajib diisi'
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) newErrors.email = 'Format email tidak valid'
    if (!form.subject) newErrors.subject = 'Pilih subjek'
    if (!form.pesan.trim()) newErrors.pesan = 'Pesan wajib diisi'
    else if (form.pesan.trim().length < 10) newErrors.pesan = 'Pesan minimal 10 karakter'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (!targetEmail) {
      setStatus('unavailable')
      return
    }
    const subject = `[Website OSIS] ${SUBJECTS[form.subject] || 'Pesan'} — ${form.nama}`
    const body = `Nama: ${form.nama}\nEmail: ${form.email}\n\n${form.pesan}`
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setStatus('sent')
    setForm({ nama: '', email: '', subject: '', pesan: '' })
  }

  return (
    <>
      <section className="surface-sky" aria-labelledby="contact-title">
        <div className="container-wide py-16 sm:py-20">
          <p className="eyebrow">HUBUNGI KAMI</p>
          <h1
            id="contact-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
          >
            Mari
            <br />
            <span className="font-serif font-medium italic text-osis">berbicara.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-charcoal/65">
            Kami terbuka untuk masukan, pertanyaan, usulan kerjasama, dan dokumentasi kegiatan.
            Silakan kirim pesan melalui formulir di bawah.
          </p>
        </div>
      </section>

      <section className="surface-cream" aria-labelledby="contact-form-title">
        <div className="container-wide py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <h2
                id="contact-form-title"
                className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
              >
                Kirim
                <br />
                <span className="font-serif font-medium italic text-osis">pesan.</span>
              </h2>

              {status === 'sent' ? (
                <div className="mt-8 p-6 bg-sky/50 border border-charcoal/10 rounded-xl text-center" data-reveal>
                  <p className="font-display text-card font-bold text-charcoal">Pesan siap dikirim!</p>
                  <p className="mt-2 font-sans text-sm text-charcoal/60">
                    Email client Anda akan terbuka dengan pesan yang sudah diformat.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus(null)}
                    className="mt-4 btn-sticker btn-sticker-charcoal inline-flex"
                  >
                    Kirim Lagi
                  </button>
                </div>
              ) : status === 'unavailable' ? (
                <div className="mt-8 p-6 bg-yellow/30 border border-yellow/30 rounded-xl text-center" data-reveal>
                  <p className="font-display text-card font-bold text-charcoal">Email belum dikonfigurasi</p>
                  <p className="mt-2 font-sans text-sm text-charcoal/60">
                    Silakan hubungi sekretariat melalui telepon: {school.phone}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus(null)}
                    className="mt-4 btn-sticker btn-sticker-charcoal inline-flex"
                  >
                    Coba Lagi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nama" className="block font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 mb-1">
                        Nama Lengkap
                      </label>
                      <Input
                        id="nama"
                        type="text"
                        value={form.nama}
                        onChange={(e) => setForm({ ...form, nama: e.target.value })}
                        className="w-full px-4 py-3 bg-sky border-2 border-charcoal/10 focus:border-osis focus:outline-none transition-colors font-sans text-sm"
                        placeholder="Nama Anda"
                      />
                      {errors.nama && (
                        <p className="mt-1 font-grotesk text-micro text-osis">{errors.nama}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 mb-1">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-sky border-2 border-charcoal/10 focus:border-osis focus:outline-none transition-colors font-sans text-sm"
                        placeholder="email@contoh.com"
                      />
                      {errors.email && (
                        <p className="mt-1 font-grotesk text-micro text-osis">{errors.email}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 mb-1">
                      Subjek
                    </label>
                    <select
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-sky border-2 border-charcoal/10 focus:border-osis focus:outline-none transition-colors font-sans text-sm"
                    >
                      <option value="">Pilih subjek</option>
                      {Object.entries(SUBJECTS).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="mt-1 font-grotesk text-micro text-osis">{errors.subject}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pesan" className="block font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 mb-1">
                      Pesan
                    </label>
                    <textarea
                      id="pesan"
                      rows={5}
                      value={form.pesan}
                      onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                      className="w-full px-4 py-3 bg-sky border-2 border-charcoal/10 focus:border-osis focus:outline-none transition-colors font-sans text-sm resize-y"
                      placeholder="Tulis pesan Anda di sini..."
                    />
                    {errors.pesan && (
                      <p className="mt-1 font-grotesk text-micro text-osis">{errors.pesan}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn-sticker btn-sticker-charcoal w-full sm:w-auto"
                  >
                    Kirim Pesan via Email
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5" data-reveal data-delay="1">
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-card font-bold uppercase leading-tight text-charcoal">
                    Informasi Kontak
                  </h3>
                  <dl className="mt-6 space-y-5 font-sans text-sm">
                    <div className="flex items-start gap-4">
                      <dt className="shrink-0 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 w-20">
                        Alamat
                      </dt>
                      <dd className="text-charcoal/65 leading-relaxed">
                        {school.name}
                        <br />{school.address}
                      </dd>
                    </div>
                    <div className="flex items-center gap-4">
                      <dt className="shrink-0 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 w-20">
                        Telepon
                      </dt>
                      <dd className="text-charcoal/65">
                        {isPlaceholder(school.phone) ? (
                          <span className="font-display text-card font-bold text-charcoal">{school.phone}</span>
                        ) : (
                          <a href={`tel:${school.phone.replace(/[^0-9+]/g, '')}`} className="link-line inline-flex w-auto">
                            {school.phone}
                          </a>
                        )}
                      </dd>
                    </div>
                    <div className="flex items-center gap-4">
                      <dt className="shrink-0 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45 w-20">
                        Email
                      </dt>
                      <dd className="text-charcoal/65">
                        {isPlaceholder(osis.email) ? (
                          <span className="font-display text-card font-bold text-charcoal">{osis.email}</span>
                        ) : (
                          <a href={`mailto:${osis.email}`} className="link-line inline-flex w-auto">
                            {osis.email}
                          </a>
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>

                {mapsEmbed && (
                  <div>
                    <h3 className="font-display text-card font-bold uppercase leading-tight text-charcoal">
                      Lokasi Kami
                    </h3>
                    <div className="mt-4 relative aspect-video overflow-hidden rounded-2xl border-2 border-charcoal/10">
                      <iframe
                        src={mapsEmbed}
                        title="Peta lokasi SMA Angkasa 1 Jakarta"
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <div className="border-t border-charcoal/10 pt-8">
                  <h3 className="font-display text-card font-bold uppercase leading-tight text-charcoal">
                    Jam Operasional
                  </h3>
                  <dl className="mt-6 space-y-3 font-sans text-sm text-charcoal/65">
                    <div className="flex justify-between">
                      <dt>Senin - Jumat</dt>
                      <dd>07:00 - 15:00 WIB</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Sabtu</dt>
                      <dd>07:00 - 12:00 WIB</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Minggu &amp; Libur</dt>
                      <dd>Tutup</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-charcoal">
        <div className="container-wide py-16 sm:py-20 text-center">
          <p className="eyebrow text-cream/55">IKUTI KAMI</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Media Sosial
            <br />
            <span className="font-serif font-medium italic text-yellow">OSIS.</span>
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            {!isPlaceholder(osis.instagram) && (
              <a
                href={`https://instagram.com/${osis.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sticker btn-sticker-cream text-charcoal hover:text-osis transition-colors"
                aria-label="Instagram OSIS"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M18.5 5.5h-.01" />
                </svg>
              </a>
            )}
            {osis.facebook && !isPlaceholder(osis.facebook) && (
              <a
                href={`https://facebook.com/${osis.facebook.replace(/\s+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sticker btn-sticker-cream text-charcoal hover:text-osis transition-colors"
                aria-label="Facebook OSIS"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            )}
            {osis.twitter && !isPlaceholder(osis.twitter) && (
              <a
                href={`https://twitter.com/${osis.twitter.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sticker btn-sticker-cream text-charcoal hover:text-osis transition-colors"
                aria-label="Twitter OSIS"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
