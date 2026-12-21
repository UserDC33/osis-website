import React from 'react'
import { Link } from 'react-router-dom'
import officers from '../data/officers.json'
import MediaFrame from '../components/ui/MediaFrame'

/**
 * YearbookMember: Consistent yearbook portrait component.
 * Layout: Portrait Photo -> Name -> Position
 */
const YearbookMember = ({ name, position, photo, index, isPlaceholder, subtitle }) => {
  const placeholder = isPlaceholder(name)
  
  return (
    <div className="group flex flex-col items-center text-center" data-reveal>
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-cream/30 border border-charcoal/5 shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
        <MediaFrame
          src={photo}
          alt={placeholder ? position : name}
          plate={String(index + 1).padStart(2, '0')}
          caption={placeholder ? "" : position}
          className="h-full w-full"
        />
        {/* Subtle overlay for editorial depth */}
        <div className="absolute inset-0 pointer-events-none border-[6px] border-white/10" />
      </div>
      
      <div className="mt-4 space-y-0.5">
        <h3 className={`font-display font-bold leading-tight text-charcoal ${placeholder ? 'text-lg opacity-50' : 'text-xl'}`}>
          {placeholder ? position : name}
        </h3>
        <p className="font-grotesk text-micro font-medium uppercase tracking-widest text-osis/80">
          {subtitle || position}
        </p>
      </div>
    </div>
  )
}

const isPlaceholder = (name) => name && /^\\[.*\\]$/.test(name.trim())

const SectionHeader = ({ number, title, subtitle }) => (
  <div className="mb-12" data-reveal>
    <div className="flex items-center gap-3 mb-2">
      <span className="font-grotesk text-xs font-bold tracking-[0.3em] text-osis">
        {String(number).padStart(2, '0')}
      </span>
      <div className="h-px flex-1 bg-charcoal/10" />
    </div>
    <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-none text-charcoal">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 font-sans text-sm text-charcoal/50 italic">
        {subtitle}
      </p>
    )}
  </div>
)

function Structure() {
  return (
    <div className="bg-canvas min-h-screen">
      {/* HERO SECTION - YEARBOOK STYLE */}
      <section className="surface-sky relative overflow-hidden border-b border-charcoal/5">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="container-wide py-24 sm:py-32 relative z-10">
          <div className="max-w-3xl" data-reveal>
            <p className="font-grotesk text-xs font-bold uppercase tracking-[0.4em] text-osis mb-6">
              Class of 2024 — 2025
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase leading-[0.9] text-charcoal">
              The People <br />
              <span className="font-serif italic font-medium text-osis">Behind the</span> <br />
              Movement.
            </h1>
            <p className="mt-8 max-w-md font-sans text-lg text-charcoal/60 leading-relaxed">
              An editorial look into the core and divisions of the OSIS SMA Angkasa 1 Jakarta organization.
            </p>
          </div>
        </div>
      </section>

      <div className="container-wide py-20">
        
        {/* 01 — PIMPINAN */}
        <section className="mb-24">
          <SectionHeader number={1} title="Executive Board" subtitle="Pimpinan Organisasi" />
          <div className="grid gap-x-8 gap-y-16 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            <YearbookMember 
              name={officers.ketua.name}
              position={officers.ketua.position}
              photo={officers.ketua.photo}
              index={0}
              isPlaceholder={isPlaceholder(officers.ketua.name)}
            />
            <YearbookMember 
              name={officers.wakil.name}
              position={officers.wakil.position}
              photo={officers.wakil.photo}
              index={1}
              isPlaceholder={isPlaceholder(officers.wakil.name)}
            />
          </div>
        </section>

        {/* 02 — SEKRETARIS */}
        <section className="mb-24">
          <SectionHeader number={2} title="Secretary" subtitle="Sekretaris" />
          <div className="grid gap-x-8 gap-y-16 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            <YearbookMember 
              name={officers.sekretaris.name}
              position={officers.sekretaris.position}
              photo={officers.sekretaris.photo}
              index={2}
              isPlaceholder={isPlaceholder(officers.sekretaris.name)}
            />
          </div>
        </section>

        {/* 03 — BENDAHARA */}
        <section className="mb-24">
          <SectionHeader number={3} title="Treasurer" subtitle="Bendahara" />
          <div className="grid gap-x-8 gap-y-16 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            <YearbookMember 
              name={officers.bendahara.name}
              position={officers.bendahara.position}
              photo={officers.bendahara.photo}
              index={3}
              isPlaceholder={isPlaceholder(officers.bendahara.name)}
            />
          </div>
        </section>

        {/* 04 — BIDANG ORGANISASI */}
        {officers.bidang && officers.bidang.length > 0 && (
          <section className="mb-24">
            <SectionHeader number={4} title="Departments" subtitle="Bidang Organisasi" />
            
            <div className="space-y-24">
              {officers.bidang.map((bid, bi) => (
                <div key={bid.name} className="space-y-12">
                  {/* Division Header */}
                  <div className="flex items-baseline gap-4 border-b border-charcoal/10 pb-4">
                    <h3 className="font-display text-2xl font-bold uppercase text-charcoal">
                      {bid.name}
                    </h3>
                    <span className="font-grotesk text-xs text-charcoal/40 uppercase tracking-widest">
                      Division {String(bi + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Koordinator and Anggota Grid */}
                  <div className="grid gap-x-8 gap-y-16 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                    {/* Koordinator is always first in the grid for the division */}
                    <YearbookMember 
                      name={bid.koordinator.name}
                      position={bid.koordinator.position}
                      photo={bid.koordinator.photo}
                      index={bi * 10 + 100} // offset to ensure unique index for plates
                      isPlaceholder={isPlaceholder(bid.koordinator.name)}
                      subtitle="Coordinator"
                    />
                    
                    {bid.anggota.map((a, ai) => (
                      <YearbookMember 
                        key={ai}
                        name={a.name}
                        position="Anggota"
                        photo={a.photo}
                        index={bi * 10 + ai + 1}
                        isPlaceholder={isPlaceholder(a.name)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* FOOTER CTA */}
      <section className="surface-charcoal py-24 text-center relative overflow-hidden">
        <div className="container-wide relative z-10">
          <p className="font-grotesk text-xs font-bold uppercase tracking-[0.4em] text-cream/40 mb-6">
            End of Chapter
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream uppercase mb-10">
            Want to join the <br />
            <span className="font-serif italic font-medium text-osis">movement?</span>
          </h2>
          <Link to="/kontak" className="btn-sticker btn-sticker-cream inline-flex">
            Get in Touch
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-osis/20 to-transparent" />
      </section>
    </div>
  )
}

export default Structure
