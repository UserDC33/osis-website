import React, { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import news from '../data/news.json'
import MediaFrame from '../components/ui/MediaFrame'

function NewsDetail() {
  const { slug } = useParams()
  const item = useMemo(() => news.find((n) => n.slug === slug), [slug])

  if (!item) return <div className="section surface-paper container-narrow text-center"><h1 className="font-display text-section font-bold">Berita tidak ditemukan</h1></div>

  return (
    <>
      <section className="section surface-paper" aria-labelledby="detail-title">
        <div className="container-narrow">
          <Link to="/berita" className="link-line mb-8 inline-block">
            ← Kembali ke Berita
          </Link>
          <header data-reveal>
            <span className="tag">{item.category}</span>
            <h1
              id="detail-title"
              className="mt-3 font-display text-section font-bold uppercase leading-[1.0]"
            >
              {item.title}
            </h1>
            <p className="mt-4 font-sans text-lead text-ink/65">{item.excerpt}</p>
          </header>
        </div>
      </section>

      <section className="section surface-cream" aria-label="Konten berita">
        <div className="container-narrow">
          <MediaFrame
            plate="DTL / BERITA"
            caption={item.category}
            className="aspect-[16/9] w-full mb-10"
            data-reveal
          />
          <article className="prose prose-ink max-w-none" data-reveal data-delay="1">
            <div
              className="font-sans text-base leading-relaxed text-ink/75 whitespace-pre-wrap"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.75,
                maxWidth: '42rem',
                margin: '0 auto',
              }}
            >
              {item.content.split('\n\n').map((para, i) => (
                <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:font-serif first-letter:text-4xl first-letter:font-bold first-letter:text-ink/60 first-letter:pr-2 first-letter:pb-1' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section surface-ink on-ink">
        <div className="container-narrow text-center">
          <p className="eyebrow text-cream/55">BACA JUGA</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Berita
            <br />
            <span className="font-serif font-medium italic text-butter">lainnya.</span>
          </h2>
          <Link to="/berita" className="btn btn-cream mt-8 inline-flex">
            Semua Berita
          </Link>
        </div>
      </section>
    </>
  )
}

export default NewsDetail
