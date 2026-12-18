import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import MediaFrame from '../ui/MediaFrame'
import newsData from '../../data/news.json'

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

function NewsTeaser() {
  const featured = newsData.find((n) => n.featured) || newsData[0]
  const rest = newsData.filter((n) => n.id !== featured.id).slice(0, 3)

  if (!featured) return null

  return (
    <section className="surface-cream section border-b-2 border-ink">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Berita &amp; Informasi</p>
            <h2 className="mt-3 max-w-3xl font-display text-section">
              What&apos;s Happening{' '}
              <span className="font-serif italic text-osis">Around Us?</span>
            </h2>
          </div>
          <Link
            to="/berita"
            className="font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] underline decoration-2 underline-offset-4 hover:text-osis"
          >
            Semua Berita
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Featured */}
          <article className="lg:col-span-7" data-reveal>
            <Link
              to={`/berita/${featured.slug}`}
              className="group block overflow-hidden rounded-[28px] border-2 border-ink bg-aqua shadow-hard transition-transform duration-300 hover:-translate-y-1"
            >
              <MediaFrame
                src={featured.image}
                alt={featured.title}
                label={featured.title}
                tone={2}
                className="aspect-[16/9] w-full border-b-2 border-ink"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="pill bg-osis">{featured.category}</span>
                  <time className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                    {formatDate(featured.date)}
                  </time>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-[1.05] sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink/70 sm:text-base">
                  {featured.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.14em]">
                  Baca Selengkapnya
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </article>

          {/* List */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col divide-y-2 divide-ink/15 rounded-[28px] border-2 border-ink bg-blush/40">
              {rest.map((item, i) => (
                <Link
                  key={item.id}
                  to={`/berita/${item.slug}`}
                  className="group flex gap-4 p-5 first:rounded-t-[26px] last:rounded-b-[26px] transition-colors hover:bg-butter/60"
                  data-reveal
                  data-delay={String(Math.min(i + 1, 3))}
                >
                  <MediaFrame
                    src={item.image}
                    alt={item.title}
                    label={item.category}
                    tone={i + 1}
                    className="h-20 w-20 shrink-0 rounded-xl border-2 border-ink sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-grotesk text-[9px] font-bold uppercase tracking-[0.16em] text-ink/55">
                        {item.category}
                      </span>
                      <span className="text-ink/30">/</span>
                      <time className="font-grotesk text-[9px] font-bold uppercase tracking-[0.12em] text-ink/45">
                        {formatDate(item.date)}
                      </time>
                    </div>
                    <h3 className="mt-1.5 line-clamp-2 font-display text-lg leading-tight transition-colors group-hover:text-osis">
                      {item.title}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.12em] text-ink/60">
                      Baca <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsTeaser
