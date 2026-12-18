import React, { useState, useMemo } from 'react'
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Filter } from 'lucide-react'
import galleryData from '../data/gallery.json'

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const categories = ['Semua', ...new Set(galleryData.map(g => g.category))]

  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'Semua') return galleryData
    return galleryData.filter(item => item.category === selectedCategory)
  }, [selectedCategory])

  const openLightbox = (index) => {
    setLightboxIndex(index)
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
  }

  const goToPrevious = () => {
    setLightboxIndex(prev => (prev === 0 ? filteredGallery.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setLightboxIndex(prev => (prev === filteredGallery.length - 1 ? 0 : prev + 1))
  }

  // Handle keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'ArrowRight') goToNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, filteredGallery.length])

  return (
    <div className="section-spacing">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Galeri <span className="text-gold-500">Kegiatan</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Dokumentasi kegiatan OSIS SMA Angkasa 1 Jakarta.
          </p>
        </div>

        {/* Filter */}
        <div className="mb-12">
          <div className="flex items-center mb-3">
            <Filter className="w-5 h-5 text-gold-500 mr-2" />
            <span className="font-medium">Kategori:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-gold-500 text-white'
                    : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item, index) => (
            <button
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-gray-200 dark:bg-navy-800 transition-all duration-300 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-gold-500"
              aria-label={`Lihat foto: ${item.title}`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="w-12 h-12 text-gray-400 group-hover:text-gold-500 transition-colors" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-left translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                <div className="text-white font-medium text-sm">{item.title}</div>
                <div className="text-white/80 text-xs">{item.category}</div>
              </div>
            </button>
          ))}
        </div>

        {filteredGallery.length === 0 && (
          <div className="text-center py-20">
            <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Belum ada foto</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Belum ada dokumentasi untuk kategori ini.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galeri foto"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Tutup galeri"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Foto berikutnya"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Content */}
          <div className="max-w-4xl w-full">
            <div className="aspect-video rounded-xl bg-gradient-sky flex items-center justify-center mb-4">
              <ImageIcon className="w-20 h-20 text-white/50" />
            </div>
            <div className="text-center text-white">
              <h3 className="text-xl font-bold mb-2">{filteredGallery[lightboxIndex].title}</h3>
              <p className="text-white/80 mb-1">{filteredGallery[lightboxIndex].description}</p>
              <p className="text-white/60 text-sm">{filteredGallery[lightboxIndex].category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery