import React, { useState } from 'react'
import { Mail, MapPin, Phone, Send, MessageSquare, Globe } from 'lucide-react'
import contactData from '../data/contact.json'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Using mailto fallback since no backend
    const mailtoLink = `mailto:${contactData.osis.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`
    window.location.href = mailtoLink
    setStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="section-spacing">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Hubungi <span className="text-gold-500">Kami</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Kami siap mendengarkan masukan, pertanyaan, dan saran Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="bg-gradient-hero text-white rounded-3xl p-8">
              <h2 className="text-2xl font-heading font-bold mb-6">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email OSIS</h3>
                    {contactData.osis.email.startsWith('[') ? (
                      <span className="text-white/80">{contactData.osis.email}</span>
                    ) : (
                      <a
                        href={`mailto:${contactData.osis.email}`}
                        className="text-white/80 hover:text-gold-400 transition-colors"
                      >
                        {contactData.osis.email}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Alamat Sekolah</h3>
                    <address className="text-white/80 not-italic">
                      {contactData.school.address}
                    </address>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Telepon Sekolah</h3>
                    {contactData.school.phone.startsWith('[') ? (
                      <span className="text-white/80">{contactData.school.phone}</span>
                    ) : (
                      <a
                        href={`tel:${contactData.school.phone}`}
                        className="text-white/80 hover:text-gold-400 transition-colors"
                      >
                        {contactData.school.phone}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Website Sekolah</h3>
                    {contactData.school.website.startsWith('[') ? (
                      <span className="text-white/80">{contactData.school.website}</span>
                    ) : (
                      <a
                        href={contactData.school.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/80 hover:text-gold-400 transition-colors"
                      >
                        {contactData.school.website}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="card-base p-8">
              <h2 className="text-2xl font-heading font-bold mb-6">Media Sosial</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={`https://instagram.com/${contactData.osis.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-4 rounded-xl bg-gray-50 dark:bg-navy-800 hover:bg-gray-100 dark:hover:bg-navy-700 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-navy-900 dark:text-white">Instagram</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {contactData.osis.instagram}
                    </div>
                  </div>
                </a>
                <a
                  href={`https://facebook.com/${contactData.osis.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-4 rounded-xl bg-gray-50 dark:bg-navy-800 hover:bg-gray-100 dark:hover:bg-navy-700 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-navy-900 dark:text-white">Facebook</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {contactData.osis.facebook}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="card-base p-8">
            <h2 className="text-2xl font-heading font-bold mb-6">Kirim Pesan</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Isi formulir di bawah ini untuk menghubungi kami. Pesan akan dikirim melalui email.
            </p>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 text-green-600">✓</div>
                  <span className="text-green-800 dark:text-green-200">
                    Formulir siap dikirim. Email client akan terbuka.
                  </span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="input-base"
                  placeholder="Nama Anda"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="input-base"
                  placeholder="email@contoh.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subjek <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-base"
                  placeholder="Subjek pesan"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pesan <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="input-base resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send className="w-5 h-5 mr-2" />
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <h2 className="text-2xl font-heading font-bold mb-6 text-center">Lokasi Sekolah</h2>
          <div className="rounded-3xl overflow-hidden border border-gray-200 dark:border-navy-700">
            <iframe
              src={contactData.mapsEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi SMA Angkasa 1 Jakarta"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact