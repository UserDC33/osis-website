import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Calendar, Tag, ArrowRight } from 'lucide-react'
import newsData from '../data/news.json'

function News() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')

  const categories = ['Semua', ...new Set(newsData.map(n => n.category))]

  const filteredNews = useMemo(() => {
    return newsData.filter(news => {
      const categoryMatch = selectedCategory === 'Semua' || news.category === selectedCategory
      const searchMatch = searchQuery === '' ||
        news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      return categoryMatch && searchMatch
    })
  }, [searchQuery, selectedCategory])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="section-spacing">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Berita & <span className="text-gold-500">Informasi</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Informasi terbaru seputar kegiatan dan pengumuman OSIS SMA Angkasa 1 Jakarta.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari berita..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-base pl-12"
              aria-label="Cari berita"
            />
          </div>

          {/* Category Filter */}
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

        {/* News Grid */}
        {filteredNews.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {filteredNews.map(news => (
              <Link
                key={news.id}
                to={`/berita/${news.slug}`}
                className="group"
              >
                <article className="card-base p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="badge-outline flex items-center">
                      <Tag className="w-3 h-3 mr-1" />
                      {news.category}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(news.date)}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-3 group-hover:text-gold-600 transition-colors">
                    {news.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow line-clamp-3">
                    {news.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-navy-700">
                    <span className="text-sm text-gray-500">Oleh {news.author}</span>
                    <span className="inline-flex items-center text-gold-600 font-medium group-hover:text-gold-700">
                      Baca Selengkapnya
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Tidak ada berita ditemukan</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Coba ubah kata kunci pencarian atau filter kategori.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default News