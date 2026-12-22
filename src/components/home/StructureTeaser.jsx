import React from 'react'
import { Link } from 'react-router-dom'
import officers from '../../data/officers.json'
import MediaFrame from '../ui/MediaFrame'

const CORE = ['ketua', 'wakil', 'sekretaris', 'sekretaris2', 'bendahara', 'bendahara2']

const plate = (n) => String(n).padStart(2, '0')

function MemberCard({ image, label, number }) {
  return (
    <article className="flex h-full flex-col">
      <div className="relative aspect-[3/4]">
        <MediaFrame src={image} alt={label} className="h-full w-full" />
      </div>
      <div className="mt-3 flex flex-1 flex-col items-center text-center">
        <span className="font-grotesk text-[10px] font-bold uppercase leading-none tracking-[0.24em] text-osis">
          {number}
        </span>
        <h3 className="mt-2 font-display text-[14px] font-bold uppercase leading-[1.15] text-charcoal sm:text-[16px]">
          {label}
        </h3>
      </div>
    </article>
  )
}

function StructureTeaser() {
  return (
    <section className="surface-cream" aria-labelledby="structure-teaser-title">
      <div className="container-wide py-16 sm:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div data-reveal>
            <p className="eyebrow">STRUKTUR ORGANISASI</p>
            <h2
              id="structure-teaser-title"
              className="font-display text-section font-bold uppercase leading-[1.0] text-charcoal"
            >
              Pengurus
              <br />
              <span className="font-serif font-medium italic text-osis">Inti</span>
            </h2>
          </div>
          <Link to="/struktur" className="link-line">
            Lihat seluruh struktur
          </Link>
        </div>

        <div className="mt-12 flex flex-col items-center sm:mt-14">
          <div className="w-full max-w-[240px] sm:max-w-[300px]">
            <MemberCard image={officers.ketua.photo} label={officers.ketua.position} number={plate(6)} />
          </div>

          <div className="h-10 w-px bg-charcoal/20" aria-hidden="true" />

          <div className="w-full max-w-[280px] sm:max-w-[300px]">
            <MemberCard image={officers.wakil.photo} label={officers.wakil.position} number={plate(7)} />
          </div>

          <div className="h-8 w-px bg-charcoal/20" aria-hidden="true" />

          <div className="w-full max-w-4xl">
            <div className="h-px w-full bg-charcoal/20" aria-hidden="true" />
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-6">
              {CORE.slice(2).map((key, i) => {
                const o = officers[key]
                return (
                  <MemberCard key={key} image={o.photo} label={o.position} number={plate(8 + i)} />
                )
              })}
            </div>
          </div>

          <div className="mt-12">
            <Link to="/struktur" className="btn-sticker btn-sticker-charcoal inline-flex">
              Lihat seluruh struktur organisasi
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StructureTeaser