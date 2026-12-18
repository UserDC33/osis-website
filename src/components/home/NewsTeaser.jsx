import React from 'react'
import { Link } from 'react-router-dom'
import news from '../../data/news.json'
import MediaFrame from '../ui/MediaFrame'

function NewsTeaser() {
  const featured = news[0]
  const secondary = news.slice(1, 4)

  return (
    <section className="surface-cream" aria-labelledby="news-teaser-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div data-reveal>
            <p className="eyebrow">BERITA & PENGUMUMAN</p>
            <h2
              id="news-teaser-title"
              className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
            >
              Berita
              <br />
              <span className="font-serif font-medium italic text-osis">terkini.</span>
            </h2>
          </div>
          <Link to="/berita" className="link-line">
            Semua berita
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <article className="lg:col-span-7" data-reveal>
            <MediaFrame
              plate="03 / BERITA"
              caption={`Kategori: ${featured.category}`}
              className="aspect-[16/9] w-full"
            />
            <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="sticker sticker-osis">{featured.category}</span>
              <time className="font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45">
                {new Date(featured.content ? '2025-01-15' : featured.slug).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </div>
            <Link to={`/berita/${featured.slug}`}>
              <h3 className="mt-3 font-display text-section font-bold uppercase leading-[1.0] text-charcoal hover:text-osis transition-colors">
                {featured.title}
              </h3>
            </Link>
            <p className="mt-4 font-sans text-lead text-charcoal/65">
              {featured.excerpt}
            </p>
          </article>

          <div className="lg:col-span-5 space-y-6" data-reveal data-delay="1">
            {secondary.map((item, i) => (
              <Link
                key={item.id}
                to={`/berita/${item.slug}`}
                className="group flex gap-4 hover:opacity-80 transition-opacity"
              >
                <MediaFrame
                  plate={String(i + 2).padStart(2, '0')}
                  caption={item.category}
                  className="shrink-0 aspect-square w-28 lg:w-32"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <span className="sticker sticker-osis">{item.category}</span>
                    <h4 className="mt-2 font-display text-card font-bold leading-tight text-charcoal group-hover:text-osis transition-colors">
                      {item.title}
                    </h4>
                  </div>
                  <p className="font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45">
                    {new Date('2025-01-15').toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsTeaser
