import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react'
import newsData from '../data/news.json'

function NewsDetail() {
  const { slug } = useParams()
  const news = newsData.find(n => n.slug === slug)

  if (!news) {
    return (
      <div className="section-spacing">
        <div className="container-narrow text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Berita Tidak Ditemukan</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Maaf, berita yang Anda cari tidak tersedia.
          </p>
          <Link to="/berita" className="btn-primary inline-flex items-center">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Kembali ke Berita
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const relatedNews = newsData
    .filter(n => n.id !== news.id && n.category === news.category)
    .slice(0, 2)

  return (
    <div className="section-spacing">
      <div className="container-narrow">
        {/* Back Link */}
        <Link
          to="/berita"
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gold-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali ke Berita
        </Link>

        {/* Article */}
        <article className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            <span className="badge-outline inline-flex items-center mb-4">
              <Tag className="w-3 h-3 mr-1" />
              {news.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              {news.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400">
              <span className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {formatDate(news.date)}
              </span>
              <span className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                {news.author}
              </span>
            </div>
          </header>

          {/* Excerpt */}
          <div className="text-xl text-gray-700 dark:text-gray-300 font-medium mb-8 pb-8 border-b border-gray-200 dark:border-navy-700">
            {news.excerpt}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            {news.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {paragraph.replace(/\*\*/g, '')}
              </p>
            ))}
          </div>
        </article>

        {/* Related News */}
        {relatedNews.length > 0 && (
          <div className="mt-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-heading font-bold mb-6">Berita Terkait</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedNews.map(related => (
                <Link
                  key={related.id}
                  to={`/berita/${related.slug}`}
                  className="card-base p-6 group"
                >
                  <h3 className="text-lg font-bold mb-2 group-hover:text-gold-600 transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NewsDetail