import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Calendar, User } from 'lucide-react'
import MediaFrame from '../components/ui/MediaFrame'
import newsData from '../data/news.json'

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

function NewsDetail() {
  const { slug } = useParams()
  const news = newsData.find((n) => n.slug === slug)

  if (!news) {
    return (
      <section className="surface-cream section">
        <div className="container-wide text-center">
          <p className="font-display text-7xl text-osis/40">404</p>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl">Berita tidak ditemukan.</h1>
          <p className="mt-3 font-sans text-ink/65">
            Maaf, berita yang kamu cari tidak tersedia.
          </p>
          <Link to="/berita" className="btn-sticker btn-ink mt-8">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Berita
          </Link>
        </div>
      </section>
    )
  }

  const relatedNews = newsData
    .filter((n) => n.id !== news.id && n.category === news.category)
    .slice(0, 2)

  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-12 sm:py-16">
          <Link
            to="/berita"
            className="inline-flex items-center gap-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] hover:text-osis"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Berita
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="pill bg-osis">{news.category}</span>
            <span className="inline-flex items-center gap-1.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(news.date)}
            </span>
            {news.author ? (
              <span className="inline-flex items-center gap-1.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">
                <User className="h-3.5 w-3.5" />
                {news.author}
              </span>
            ) : null}
          </div>

          <h1
            className="mt-5 max-w-5xl font-display text-[clamp(2rem,5.5vw,4.75rem)] leading-[0.95] tracking-[-0.025em]"
            data-reveal
          >
            {news.title}
          </h1>
        </div>
      </section>

      <section className="surface-cream section">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <MediaFrame
              src={news.image}
              alt={news.title}
              label={news.category}
              tone={2}
              eager
              className="aspect-[16/9] w-full rounded-[28px] border-2 border-ink shadow-hard"
            />

            <p className="mt-6 border-b-2 border-ink/15 pb-6 font-sans text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
              {news.excerpt}
            </p>

            <article className="mt-8 space-y-5">
              {news.content.split('\n\n').map((paragraph, index) => (
                <p
                  key={index}
                  className="font-sans text-base leading-[1.8] text-ink/78 sm:text-[17px]"
                >
                  {paragraph.replace(/\*\*/g, '')}
                </p>
              ))}
            </article>

            <div className="mt-12 rounded-3xl border-2 border-ink bg-butter p-6 shadow-hard">
              <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-ink/55">
                Bagikan atau cek kegiatan lain
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/galeri" className="btn-sticker btn-ink">
                  Lihat Galeri
                </Link>
                <Link to="/berita" className="btn-sticker btn-cream">
                  Berita Lainnya
                </Link>
              </div>
            </div>
          </div>

          {relatedNews.length > 0 && (
            <div className="mx-auto mt-16 max-w-4xl border-t-2 border-ink/15 pt-10">
              <h2 className="font-display text-2xl sm:text-3xl">Berita Terkait</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {relatedNews.map((related, i) => (
                  <Link
                    key={related.id}
                    to={`/berita/${related.slug}`}
                    className={`card-sticker group overflow-hidden ${i === 0 ? 'bg-blush' : 'bg-aqua'}`}
                  >
                    <MediaFrame
                      src={related.image}
                      alt={related.title}
                      label={related.category}
                      tone={i + 1}
                      className="aspect-[16/9] w-full border-b-2 border-ink"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="p-5">
                      <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">
                        {related.category} · {formatDate(related.date)}
                      </p>
                      <h3 className="mt-2 font-display text-lg leading-tight transition-colors group-hover:text-osis">
                        {related.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.12em]">
                        Baca <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default NewsDetail
