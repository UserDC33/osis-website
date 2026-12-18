import React from 'react'
import { Link } from 'react-router-dom'
import news from '../data/news.json'
import MediaFrame from '../components/ui/MediaFrame'

function News() {
  const featured = news[0]
  const others = news.slice(1)

  return (
    <>
      <section className="surface-sky" aria-labelledby="news-title">
        <div className="container-wide py-16 sm:py-20">
          <p className="eyebrow">BERITA &amp; PENGUMUMAN</p>
          <h1
            id="news-title"
            className="mt-4 font-display text-hero font-bold uppercase leading-[0.92] text-charcoal"
          >
            Berita
            <br />
            <span className="font-serif font-medium italic text-osis">terkini.</span>
          </h1>
          <p className="mt-6 max-w-[540px] font-sans text-lead text-charcoal/65">
            Informasi terbaru seputar kegiatan, pengumuman, dan prestasi OSIS SMA Angkasa 1 Jakarta.
          </p>
        </div>
      </section>

      <section className="surface-cream overflow-hidden" aria-labelledby="news-featured-title">
        <div className="container-wide py-16 sm:py-20">
          <article className="grid gap-8 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-7 min-w-0">
              <MediaFrame
                plate="01 / BERITA UTAMA"
                caption={`Kategori: ${featured.category}`}
                className="aspect-[16/9] w-full"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between min-w-0">
              <div>
                <span className="sticker sticker-osis">{featured.category}</span>
                <Link to={`/berita/${featured.slug}`}>
                  <h2
                    id="news-featured-title"
                    className="mt-3 font-display text-section font-bold uppercase leading-[1.0] text-charcoal hover:text-osis transition-colors"
                  >
                    {featured.title}
                  </h2>
                </Link>
                <p className="mt-4 font-sans text-lead text-charcoal/65">
                  {featured.excerpt}
                </p>
              </div>
              <Link to={`/berita/${featured.slug}`} className="link-line mt-6">
                Baca selengkapnya
              </Link>
            </div>
          </article>

          <div className="mt-16 rule-cream" data-reveal data-delay="1" aria-hidden="true" />
        </div>
      </section>

      <section className="surface-sky" aria-labelledby="news-list-title">
        <div className="container-wide py-16 sm:py-20">
          <h2
            id="news-list-title"
            className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
          >
            Berita
            <br />
            <span className="font-serif font-medium italic text-osis">lainnya.</span>
          </h2>

          <ul className="mt-10 divide-y divide-charcoal/10" data-reveal>
            {others.map((item, i) => (
              <li key={item.id} className="py-6">
                <Link
                  to={`/berita/${item.slug}`}
                  className="group flex gap-5 hover:opacity-80 transition-opacity"
                >
                  <MediaFrame
                    plate={String(i + 2).padStart(2, '0')}
                    caption={item.category}
                    className="shrink-0 aspect-square w-24 lg:w-28"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="sticker sticker-osis">{item.category}</span>
                      <h3 className="mt-2 font-display text-card font-bold leading-tight text-charcoal group-hover:text-osis transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/45">
                      {new Date('2025-01-15').toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-charcoal">
        <div className="container-wide py-16 sm:py-20 text-center">
          <p className="eyebrow text-cream/55">TIDAK MENEMUKAN YANG DICARI?</p>
          <h2 className="mt-4 font-display text-section font-bold uppercase leading-[1.0] text-cream">
            Hubungi
            <br />
            <span className="font-serif font-medium italic text-yellow">kami.</span>
          </h2>
          <a href="/kontak" className="btn-sticker btn-sticker-cream mt-8 inline-flex">
            Kirim Pesan
          </a>
        </div>
      </section>
    </>
  )
}

export default News
