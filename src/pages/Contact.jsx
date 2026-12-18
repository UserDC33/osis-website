import React, { useState } from 'react'
import { Mail, MapPin, Phone, Send, Instagram, Facebook, Globe, MessageSquare } from 'lucide-react'
import contactData from '../data/contact.json'

const { school, osis } = contactData
const isPlaceholder = (value) => typeof value === 'string' && value.trim().startsWith('[')

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const targetEmail = !isPlaceholder(osis.email) ? osis.email : !isPlaceholder(school.email) ? school.email : ''

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!targetEmail) {
      setStatus('unavailable')
      return
    }
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `Nama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`
    window.location.href = mailto
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-14 sm:py-20">
          <p className="eyebrow" data-reveal>
            Kontak
          </p>
          <h1
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,5.75rem)] leading-[0.9] tracking-[-0.03em]"
            data-reveal
            data-delay="1"
          >
            Let&apos;s make something{' '}
            <span className="font-serif italic text-osis">happen.</span>
          </h1>
          <p
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75"
            data-reveal
            data-delay="2"
          >
            Hubungi OSIS atau sekolah lewat informasi resmi di bawah ini. Semua data kontak
            bersumber dari satu file yang sama.
          </p>
        </div>
      </section>

      <section className="surface-cream section">
        <div className="container-wide grid gap-8 lg:grid-cols-12">
          {/* Info */}
          <div className="lg:col-span-5">
            <div className="card-sticker bg-aqua p-6 sm:p-8" data-reveal>
              <h2 className="font-display text-2xl">Informasi resmi</h2>
              <ul className="mt-6 space-y-5 font-sans text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
                      Alamat sekolah
                    </p>
                    <address className="mt-1 not-italic leading-relaxed text-ink/80">
                      {school.address}
                    </address>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
                      Telepon
                    </p>
                    {isPlaceholder(school.phone) ? (
                      <p className="mt-1 text-ink/80">{school.phone}</p>
                    ) : (
                      <a
                        href={`tel:${school.phone}`}
                        className="mt-1 block text-ink/80 underline decoration-2 underline-offset-2"
                      >
                        {school.phone}
                      </a>
                    )}
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
                      Email sekolah
                    </p>
                    {isPlaceholder(school.email) ? (
                      <p className="mt-1 break-all text-ink/80">{school.email}</p>
                    ) : (
                      <a
                        href={`mailto:${school.email}`}
                        className="mt-1 block break-all text-ink/80 underline decoration-2 underline-offset-2"
                      >
                        {school.email}
                      </a>
                    )}
                  </div>
                </li>
                <li className="flex gap-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] text-ink/55">
                      Website sekolah
                    </p>
                    {isPlaceholder(school.website) ? (
                      <p className="mt-1 break-all text-ink/80">{school.website}</p>
                    ) : (
                      <a
                        href={school.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block break-all text-ink/80 underline decoration-2 underline-offset-2"
                      >
                        {school.website}
                      </a>
                    )}
                  </div>
                </li>
              </ul>
            </div>

            <div className="card-sticker mt-5 bg-blush p-6 sm:p-8" data-reveal data-delay="1">
              <h2 className="font-display text-2xl">Media sosial</h2>
              <div className="mt-5 space-y-3">
                {!isPlaceholder(osis.instagram) && (
                  <a
                    href={`https://instagram.com/${String(osis.instagram).replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-cream px-4 py-3 transition hover:bg-butter"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span className="font-sans text-sm">
                      Instagram · <span className="font-bold">{osis.instagram}</span>
                    </span>
                  </a>
                )}
                {!isPlaceholder(osis.facebook) && (
                  <a
                    href={`https://facebook.com/${osis.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-cream px-4 py-3 transition hover:bg-butter"
                  >
                    <Facebook className="h-4 w-4" />
                    <span className="font-sans text-sm">
                      Facebook · <span className="font-bold">{osis.facebook}</span>
                    </span>
                  </a>
                )}
                {!isPlaceholder(osis.email) && (
                  <a
                    href={`mailto:${osis.email}`}
                    className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-cream px-4 py-3 transition hover:bg-butter"
                  >
                    <Instagram className="hidden h-4 w-4" />
                    <Mail className="h-4 w-4" />
                    <span className="break-all font-sans text-sm">
                      Email · <span className="font-bold">{osis.email}</span>
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="card-sticker bg-butter p-6 sm:p-8" data-reveal data-delay="1">
              <h2 className="font-display text-2xl sm:text-3xl">Kirim pesan</h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">
                Formulir ini membuka aplikasi email kamu. Tidak ada data yang disimpan di server.
              </p>

              {status === 'success' && (
                <div className="mt-5 rounded-2xl border-2 border-ink bg-cream px-4 py-3 font-sans text-sm">
                  Formulir siap dikirim — aplikasi email akan terbuka.
                </div>
              )}
              {status === 'unavailable' && (
                <div className="mt-5 rounded-2xl border-2 border-ink bg-blush px-4 py-3 font-sans text-sm">
                  Email resmi belum tersedia. Silakan gunakan nomor telepon sekolah.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block font-grotesk text-[10px] font-bold uppercase tracking-[0.16em]"
                    >
                      Nama lengkap *
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="input-sticker"
                      placeholder="Nama kamu"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block font-grotesk text-[10px] font-bold uppercase tracking-[0.16em]"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="input-sticker"
                      placeholder="email@contoh.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block font-grotesk text-[10px] font-bold uppercase tracking-[0.16em]"
                  >
                    Subjek *
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="input-sticker"
                    placeholder="Ada apa?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-grotesk text-[10px] font-bold uppercase tracking-[0.16em]"
                  >
                    Pesan *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="input-sticker resize-none"
                    placeholder="Tulis pesanmu di sini..."
                  />
                </div>

                <button type="submit" className="btn-sticker btn-ink w-full">
                  <Send className="h-4 w-4" />
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="container-wide mt-10">
          <div className="overflow-hidden rounded-[28px] border-2 border-ink shadow-hard" data-reveal>
            <iframe
              src={contactData.mapsEmbed}
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Peta lokasi ${school.name}`}
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
