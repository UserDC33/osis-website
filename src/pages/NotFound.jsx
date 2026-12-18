import React from 'react'
import { Link } from 'react-router-dom'
import { Home, RotateCcw, Search } from 'lucide-react'

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-9xl font-heading font-bold text-gold-500/20 mb-4">404</div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
          Halaman <span className="text-gold-500">Tidak Ditemukan</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary inline-flex items-center justify-center">
            <Home className="w-5 h-5 mr-2" />
            Kembali ke Beranda
          </Link>
          <Link to="/berita" className="btn-outline inline-flex items-center justify-center">
            <Search className="w-5 h-5 mr-2" />
            Cari Berita
          </Link>
        </div>
        <div className="mt-12 text-gray-500 text-sm">
          <p>Atau coba periksa URL dan coba lagi.</p>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center mt-2 text-gold-600 hover:text-gold-700 font-medium"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            Kembali ke halaman sebelumnya
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotFound