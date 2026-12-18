import React, { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import news from '../data/news.json'
import MediaFrame from '../components/ui/MediaFrame'
import { parseArticleContent } from '../lib/articleContent'

function NewsDetail() {
  const { slug } = useParams()
  const item = useMemo(() => news.find((n) => n.slug === slug), [slug])

  if (!item) return (
    <div className="surface-sky min-h-[60vh] flex items-center justify-center">
      <div className="container-wide text-center">
        <h1 className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal">
          Berita tidak ditemukan
        </h1>
        <Link to="/berita" className="btn-sticker btn-sticker-charcoal mt-6 inline-flex">
          Kembali ke Berita
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <section className="surface-sky" aria-labelledby="detail-title">
        <div className="container-wide py-16 sm:py-20">
          <Link to="/berita" className="link-line mb-8 inline-block">
            &larr; Kembali ke Berita
          </Link>
          <header data-reveal>
            <span className="sticker sticker-osis">{item.category}</span>
            <h1
              id="detail-title"
              className="mt-3 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
            >
              {item.title}
            </h1>
            <p className="mt-4 font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45">
              {new Date(item.date).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </header>
        </div>
      </section>

      <section className="surface-cream" aria-label="Konten berita">
        <div className="container-wide py-16 sm:py-20">
          <MediaFrame
            plate=""
            className="aspect-[16/9] w-full max-w-4xl mx-auto mb-10"
            data-reveal
          />
          <article className="max-w-3xl mx-auto font-sans text-lead leading-relaxed" data-reveal data-delay="1">
            <div className="article-body">
              {parseArticleContent(item.content).map((block) => {
                switch (block.type) {
                  case 'lead':
                    return (
                      <p key={block.key} className="mb-6 text-charcoal/75 leading-relaxed">
                        {block.content}
                      </p>
                    )
                  case 'p':
                    return (
                      <p key={block.key} className="mb-6 text-charcoal/75 leading-relaxed">
                        {block.content}
                      </p>
                    )
                  case 'h3':
                    return (
                      <h3 key={block.key} className="font-display text-xl text-charcoal mt-10 mb-4 tracking-tight">
                        {block.text}
                      </h3>
                    )
                  case 'ul':
                    return (
                      <ul key={block.key} className="list-disc list-inside space-y-3 text-charcoal/75 leading-relaxed mb-6 pl-2">
                        {block.items.map((item2, i) => (
                          <li key={`${block.key}-li${i}`}>{item2}</li>
                        ))}
                      </ul>
                    )
                  default:
                    return null
                }
              })}
            </div>
          </article>
        </div>
      </section>

      <section className="surface-charcoal">
        <div className="container-wide py-16 sm:py-20 text-center">
          <p className="eyebrow text-cream/55">BACA JUGA</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Berita
            <br />
            <span className="font-serif font-medium italic text-yellow">lainnya.</span>
          </h2>
          <Link to="/berita" className="btn-sticker btn-sticker-cream mt-8 inline-flex">
            Semua Berita
          </Link>
        </div>
      </section>
    </>
  )
}

export default NewsDetail
