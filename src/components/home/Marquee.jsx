import React from 'react'
import officers from '../../data/officers.json'

/**
 * Marquee — continuous horizontal ticker.
 * Charcoal bg, cream text, sparkle icons between items.
 * Pauses on hover, respects prefers-reduced-motion.
 */

// Build dynamic items from officers data
const getMarqueeItems = () => {
  const bidangCount = officers.bidang?.length || 5

  // Gracefully handle placeholders: if value looks like [Placeholder], skip item
  const cleanName = (name, role) =>
    name && !/^\[.*\]$/.test(name.trim()) ? `${role}: ${name}` : null

  const dynamic = [
    cleanName(officers.ketua?.name, 'Ketua OSIS'),
    cleanName(officers.wakil?.name, 'Wakil Ketua OSIS'),
    cleanName(officers.sekretaris?.name, 'Sekretaris OSIS'),
    cleanName(officers.bendahara?.name, 'Bendahara OSIS'),
  ].filter(Boolean)

  return [
    'OSIS SMA Angkasa 1',
    'Periode 2024/2025',
    ...dynamic,
    `${bidangCount} Bidang Kerja`,
    'Program Kerja Aktif',
    'Galeri Dokumentasi',
    'Berita & Pengumuman',
    'Hubungi Kami',
  ]
}

const items = getMarqueeItems()

function Marquee() {
  return (
    <section className="surface-charcoal overflow-hidden" aria-label="Marquee informasi OSIS">
      <div className="flex whitespace-nowrap animate-marquee">
        {items.flatMap((item, i) => [
          <span key={`${i}-text`} className="px-6 font-grotesk text-lg font-medium uppercase tracking-[0.12em] text-cream">
            {item}
          </span>,
          <span key={`${i}-sparkle`} className="flex items-center justify-center px-4 text-osis">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93l-14.14 14.14" />
            </svg>
          </span>,
        ])}
        {/* Duplicate items for seamless loop (animate-marquee translates -50%) */}
        <div aria-hidden="true">
          {items.flatMap((item, i) => [
            <span key={`${i}-text-dup`} className="px-6 font-grotesk text-lg font-medium uppercase tracking-[0.12em] text-cream">
              {item}
            </span>,
            <span key={`${i}-sparkle-dup`} className="flex items-center justify-center px-4 text-osis">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93l-14.14 14.14" />
              </svg>
            </span>,
          ])}
        </div>
      </div>
    </section>
  )
}

export default Marquee
