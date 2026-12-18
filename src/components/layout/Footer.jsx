import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Github } from 'lucide-react'
import contactData from '../../data/contact.json'

function Footer() {
  const { school } = contactData
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-narrow">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-white font-bold text-base">OSIS</span>
              </div>
              <div>
                <div className="font-heading font-bold text-xl">OSIS SMA Angkasa 1</div>
                <div className="text-gray-400 text-sm">Jakarta</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Wadah pengembangan potensi siswa melalui kegiatan intra dan ekstrakurikuler.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Navigasi Cepat</h3>
            <ul className="space-y-2">
              <li><Link to="/tentang" className="text-gray-400 hover:text-gold-500 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/struktur" className="text-gray-400 hover:text-gold-500 transition-colors">Struktur Organisasi</Link></li>
              <li><Link to="/program" className="text-gray-400 hover:text-gold-500 transition-colors">Program Kerja</Link></li>
              <li><Link to="/berita" className="text-gray-400 hover:text-gold-500 transition-colors">Berita & Informasi</Link></li>
              <li><Link to="/galeri" className="text-gray-400 hover:text-gold-500 transition-colors">Galeri</Link></li>
              <li><Link to="/kontak" className="text-gray-400 hover:text-gold-500 transition-colors">Kontak</Link></li>
            </ul>
          </div>

          {/* School Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Informasi Sekolah</h3>
            <ul className="space-y-2 text-gray-400">
              <li>{school.name}</li>
              <li>{school.address}</li>
              <li>Email: {school.email}</li>
              <li>Telp: {school.phone}</li>
            </ul>
          </div>

          {/* Development Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Pengembangan</h3>
            <p className="text-gray-400 text-sm mb-4">
              Website ini dikembangkan dengan teknologi modern dan sumber terbuka.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-navy-700"></div>

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} OSIS SMA Angkasa 1 Jakarta. Hak cipta dilindungi.
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <span className="flex items-center">
              Dibuat dengan <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" /> untuk siswa
            </span>
            <span>•</span>
            <span>Semua gambar hak milik sekolah</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer