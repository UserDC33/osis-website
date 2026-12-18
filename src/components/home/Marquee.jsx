import React from 'react'

/**
 * Marquee — continuous horizontal ticker.
 * Charcoal bg, cream text, sparkle icons between items.
 * Pauses on hover, respects prefers-reduced-motion.
 */
const items = [
  'OSIS SMA Angkasa 1',
  'Periode 2024/2025',
  'Ketua: [Nama Ketua]',
  'Wakil: [Nama Wakil]',
  'Sekretaris: [Nama Sekretaris]',
  'Bendahara: [Nama Bendahara]',
  '6 Bidang Kerja',
  'Program Kerja Aktif',
  'Galeri Dokumentasi',
  'Berita & Pengumuman',
  'Hubungi Kami',
]

function Marquee() {
  return (
    <section className="surface-charcoal overflow-hidden" aria-label="Marquee informasi OSIS">
      <div className="flex whitespace-nowrap animate-marquee" aria-hidden="true">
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
      </div>
    </section>
  )
}

export default Marquee
