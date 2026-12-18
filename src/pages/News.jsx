import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search } from 'lucide-react'
import MediaFrame from '../components/ui/MediaFrame'
import newsData from '../data/news.json'

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

function News() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')

  const categories = ['Semua', ...new Set(newsData.map((n) => n.category))]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return newsData.filter((item) => {
      const matchCat = category === 'Semua' || item.category === category
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [query, category])

  return (
    <>
      <section className="surface-aqua border-b-2 border-ink">
        <div className="container-wide py-14 sm:py-20">
          <p className="eyebrow" data-reveal>
            Berita &amp; Informasi
          </p>
          <h1
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,5.75rem)] leading-[0.9] tracking-[-0.03em]"
            data-reveal
            data-delay="1"
          >
            What&apos;s happening{' '}
            <span className="font-serif italic text-osis">around us?</span>
          </h1>
          <p
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75"
            data-reveal
            data-delay="2"
          >
            Kabar terbaru kegiatan dan pengumuman OSIS SMA Angkasa 1 Jakarta.
          </p>
        </div>
      </section>

      <section className="surface-cream section">
        <div className="container-wide">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between" data-reveal>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border-2 border-ink px-4 py-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.08em] transition-all ${
                    category === cat ? 'bg-osis shadow-hard-sm' : 'hover:bg-butter'
                  }`}
                  aria-pressed={category === cat}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari berita..."
                className="input-sticker pl-11"
                aria-label="Cari berita"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-12 rounded-3xl border-2 border-ink bg-butter/50 p-10 text-center">
              <h2 className="font-display text-2xl">Belum ada berita yang cocok.</h2>
              <p className="mt-2 font-sans text-sm text-ink/65">
                Coba kata kunci lain atau pilih kategori Semua.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, i) => (
                <Link
                  key={item.id}
                  to={`/berita/${item.slug}`}
                  className={`card-sticker group flex flex-col overflow-hidden ${
                    i % 3 === 0 ? 'bg-aqua' : i % 3 === 1 ? 'bg-blush' : 'bg-butter'
                  }`}
                  data-reveal
                  data-delay={String(Math.min((i % 3) + 1, 3))}
                >
                  <MediaFrame
                    src={item.image}
                    alt={item.title}
                    label={item.category}
                    tone={i}
                    className="aspect-[16/10] w-full border-b-2 border-ink"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="pill bg-cream/70">{item.category}</span>
                      <time className="font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">
                        {formatDate(item.date)}
                      </time>
                    </div>
                    <h2 className="mt-3 font-display text-xl leading-tight transition-colors group-hover:text-osis">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 font-sans text-sm leading-relaxed text-ink/70">
                      {item.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 font-grotesk text-[11px] font-bold uppercase tracking-[0.12em]">
                      Baca Selengkapnya
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default News
