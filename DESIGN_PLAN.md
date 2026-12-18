# DESIGN PLAN — Playful Editorial Redesign
**OSIS SMA Angkasa 1 Jakarta** • Vite + React 18 + Tailwind v3 + React Router (HashRouter) • Budget Rp0

---

## 0. Audit Kode Saat Ini (hasil inspeksi)

| Area | Kondisi sekarang |
|---|---|
| Stack | Vite 5, React 18, React Router 6 (HashRouter), Tailwind 3.4, lucide-react, clsx |
| Routing | `App.jsx` nested route: `/` → Layout (Navbar + Outlet + Footer), child: `index` Home, `tentang`, `struktur`, `program`, `berita`, `berita/:slug`, `galeri`, `kontak`, `*` NotFound. **Tidak ada basename** (jangan tambah lagi — sudah pernah bikin blank). |
| Warna lama | `navy-*` (biru dongker), `gold-*` (amber), `sky-*`; `darkMode: 'class'` via localStorage `darkMode` di Navbar |
| Font lama | Inter (body), Poppins (heading) via index.css `@import` |
| Komponen | `Layout.jsx`, `Navbar.jsx` (sticky, menu mobile, dark toggle), `Footer.jsx` (baca `contact.json`), 8 halaman di `src/pages/` |
| Data | `src/data/`: `profile.json`, `contact.json`, `officers.json`, `programs.json`, `news.json`, `gallery.json` — semua diimpor langsung |
| CSS global | `src/index.css`: `@layer base/components/utilities`, class `.container-narrow`, `.section-spacing`, `.card-base`, `.btn-primary/secondary/outline`, animasi `fade-in`, `slide-up` |
| **Masalah aset** | `public/` hanya berisi `logo.svg` + `placeholder.svg`. JSON mereferensikan `/gallery/*.webp`, `/news/*.webp` → **broken image** saat ini. `officers.json` masih `[Nama Ke...]` placeholder. |
| Keamanan data | `contact.json` = satu sumber untuk Navbar/Contact/Footer. `mapsEmbed` ada. |

**Kesimpulan audit:** fondasi routing & data sehat. Redesign cukup di lapisan visual: token warna, font, komponen layout, isi tiap section Home + polish halaman lain. Tidak perlu ganti framework, tidak perlu router baru.

---

## 1. Design Direction

- Konsep: **Playful Editorial / Creative Youth Culture / Retro-Modern**
- Surface archetype: **Decide/Learn** (landing) — satu ide besar per section, hero besar, editorial magazine.
- Karakter: bold type, blok warna pastel, stiker/dekorasi miring (rotate -6° s/d 6°), garis tegas charcoal, komposisi asimetris, marquee berjalan, komposisi collage untuk galeri.
- Anti-pola: tidak ada 3-card identik ber-ikon di tengah, tidak ada gradient ungu/biru korporat, tidak ada glassmorphism, tidak ada hero centered simetris.

## 2. Color System (Tailwind tokens baru)

```
cream      #FFFDF5   (base surface, section About / cards terang)
sky        #C9EEF0   (canvas utama, hero, background body)
orange     #F4A51C   (identitas OSIS; CTA, highlight, sticker)  → alias `osis`
pink       #F6C8D4   (supporting, card program, sticker)
yellow     #F5E7A2   (supporting, highlight teks, badge)
charcoal   #242424   (ink utama, footer, section dark, teks)
```
Aturan kontras: teks body selalu `charcoal` di atas cream/sky/pink/yellow; teks di atas orange pakai charcoal (bukan putih — kontras rendah). Putih hanya untuk teks di atas charcoal.
Dark mode: charcoal jadi canvas, cream jadi teks; aksen tetap orange/sky/pink/yellow. Tetap pakai pendekatan class `dark` + localStorage yang sudah ada.

## 3. Typography

Google Fonts (gratis, via `@import` index.css atau `<link>` di index.html):
- **Display**: `Archivo Black` (headline berat, all-caps, opsional Space Grotesk untuk sub-display)
- **Editorial serif accent**: `Playfair Display` italic (kata sisipan di headline, misal "*Matter*")
- **Body / UI**: `DM Sans` (400/500/700)
Skala (clamp responsif):
- Hero: `clamp(3rem, 9vw, 8.5rem)`, line-height 0.92, tracking -0.03em
- Section title: `clamp(2.25rem, 5vw, 4.5rem)`
- Card title: 1.25–1.75rem, body 1rem/1.625
- Eyebrow label: mono-ish uppercase 12px, letter-spacing 0.16em, pakai DM Sans 700 atau Space Grotesk 500
Hierarki via ukuran + warna + rotasi ringan, bukan kotak dekoratif.

## 4. Komponen Global Baru (Tailwind + CSS)

- `.btn-sticker` — tombol kapsul pill radius penuh, border 2px charcoal, shadow hard offset `4px 4px 0 #242424`, hover translasi (-2,-2) + shadow membesar. Varian: orange, cream, charcoal.
- `.card-sticker` — kartu border 2px charcoal, radius 20-28px, hard shadow, warna pastel per tipe.
- `.section-eyebrow` — label kecil uppercase dengan dot oranye.
- `.sticker` — badge teks miring (rotate ±6°) background orange/pink/yellow, dipakai dekoratif.
- Reveal utility: kelas `[data-reveal]` + IntersectionObserver → fade+slide-up sekali; `prefers-reduced-motion` menonaktifkan.
- Marquee: track flex infinite, duplikat konten 2×, `animation: marquee 24s linear infinite`; pause di hover; reduced-motion → static.
- Grid/paper texture: background pattern dot/tipografi besar dekoratif di footer.

## 5. Rencana Halaman & Section

### 5.1 Navbar (global)
- Sticky, tinggi ~72px, background sky transparan + blur tipis hanya saat scroll (atau solid sky).
- Kiri: logo bulat OSIS (logo.svg atau mode teks "OSIS • SMA Angkasa 1") + wordmark.
- Kanan: menu teks uppercase bold kecil (Beranda, Tentang Kami, Struktur, Program Kerja, Berita, Galeri, Kontak) + dark toggle (ikon bulat orange/cream).
- Hover nav: underline tebal oranye bergerak dari kiri + rotasi kecil stiker; item aktif = pill oranye.
- Mobile: hamburger → panel full-width cream dengan link besar stacked (font display), animasi slide.
- Semua tombol punya aria-label; target ≥44px.

### 5.2 Home — urutan section
1. **Hero** (bg sky):
   - Headline: `MAKE YOUR SCHOOL LIFE MATTER.` — "MAKE" Archivo Black charcoal, "SCHOOL LIFE" italic Playfair putih/cream-outline, "MATTER." oranye; 3 baris, asimetris.
   - Sub: "Bersama OSIS SMA Angkasa 1 Jakarta, ciptakan pengalaman, inspirasi, dan perubahan positif."
   - CTA: **Kenali OSIS Kami** (btn orange → `/tentang`), **Lihat Kegiatan** (btn outline cream → `/galeri`).
   - Dekorasi: stiker "EST. 2024", bintang/sparkle, garis coretan SVG, badge "2024/2025", elemen melayang pelan (float animation, reduced-motion dimatikan).
   - Visual kanan: frame foto miring (collage polaroid) berisi foto kegiatan siswa; **jika foto asli belum ada → pakai blok tipografi/ilustrasi SVG/placeholder.svg berframe**, bukan foto stok palsu.
2. **Marquee** (bg charcoal, teks cream): `CREATE ✦ INSPIRE ✦ COLLABORATE ✦ LEAD ✦ MAKE AN IMPACT ✦` repeat, scroll halus.
3. **About** (bg cream): judul "More Than Just An Organization." + teks profil dari `profile.json` (about.history/vision), layout editorial 2 kolom: kiri foto/elemen visual miring, kanan paragraf + 3 stat/quote sticker (bukan angka karangan → gunakan tagline & visi), tombol arrow ke `/tentang`.
4. **Program Kerja** (bg sky): horizontal carousel (scroll-snap + tombol prev/next + swipe) kartu-kartu program dari `programs.json`, tiap kartu warna pastel berbeda (orange/pink/yellow/cream), border charcoal + hard shadow, kategori badge, deskripsi singkat, tombol "Detail" → `/program`. 8 kartu, sehingga carousel layak.
5. **Berita** (bg cream): judul "What's Happening Around Us?" — editorial cards: 1 featured besar + 2-3 kartu kecil dari `news.json`, thumbnail (jika aset belum ada: blok warna+inisial/kategori), tanggal, kategori pill, judul, excerpt, "Baca selengkapnya" → `/berita/:slug`. Link "Semua Berita".
6. **Galeri** (bg sky atau cream): collage masonry (CSS columns/grid tak sama tinggi), radius besar 24px, hover zoom + overlay judul, klik buka **lightbox** (modal) dengan tombol prev/next/close & Esc. Sumber `gallery.json`. Placeholder grafis bila foto asli belum tersedia.
7. **Struktur/Pengurus** (bg charcoal, teks cream — section dark): judul "The People Behind It." — profile cards dari `officers.json` (ketua, wakil, sekretaris, bendahara, bidang). Kartu portrait dengan latar pastel, nama display, jabatan, foto (placeholder.svg berdandan warna kalau belum ada foto). Tautan "Lihat Struktur Lengkap" → `/struktur`.
8. **Kontak** (bg orange / cream): judul besar "LET'S MAKE SOMETHING HAPPEN." + info kontak dari `contact.json` (alamat, telepon, email, website, Instagram, Facebook), tombol telepon/email, tautan sosial. CTA ke `/kontak`.
9. **Footer** (bg charcoal, teks cream): logo + deskripsi, navigasi cepat, info sekolah (contact.json), media sosial, copyright. Typografi raksasa dekoratif "OSIS ANGKASA 1" di dasar footer (outline/lower opacity), sesuai permintaan.

### 5.3 Halaman lain (polish visual agar konsisten, struktur konten tetap)
- `About` — hero judul editorial, visi/misi kartu sticky/bold, timeline singkat (tanpa data karangan).
- `Structure` — grid kartu pengurus gaya stiker.
- `Programs` — grid kartu pastel selang-seling warna (bukan identik semua).
- `News` & `NewsDetail` — editorial layout, thumbnail, kategori, tanggal, isi teks.
- `Gallery` — masonry + lightbox (komponen sama dengan Home/`.

## 6. Interactions & Motion

- Smooth scroll (CSS) + scroll-behavior dimatikan untuk reduced-motion.
- Scroll reveal: IntersectionObserver hook `useReveal` (class baru, sekali jalan, threshold 0.15).
- Float dekorasi: keyframes float 6-8s alternate, active hanya di hero.
- Hover kartu: translate + shadow membesar + rotasi ringan.
- Carousel program: scroll-snap horizontal + tombol panah (bukan library, hindari dependensi).
- Timebox: animasi CSS murni, tidak menambah lib berat; target bundle tetap ~<300KB.
- `@media (prefers-reduced-motion: reduce)` → matikan marquee/float/reveal (tampil normal).
- Page transition: CSS fade ringan saat mount tiap halaman (kelas `animate-page-in`).

## 7. Responsive

- Breakpoint: mobile-first Tailwind (sm 640 / md 768 / lg 1024 / xl 1280).
- Hero: headline clamp, stack vertikal di <md, visual di bawah teks; marquee tetap.
- Carousel program: full-bleed cards 85vw di mobile, gap 1rem.
- Galeri: 2 kolom mobile, 3 kolom md, 4 kolom lg.
- Navbar: hamburger <lg, panel besar font display.
- Font sizes via clamp sehingga tidak perlu "mengecilkan desktop".

## 8. Data & Aset

- Tidak mengubah struktur JSON; hanya menambah field bila perlu (mis. `color` aksen per program boleh dihitung dari index di komponen — tanpa ubah data).
- Foto: **tidak ada foto resmi di repo saat ini**. Rencana: `image` kosong/tidak ada → komponen `MediaPlaceholder` (blok warna + ikon/teks judul) otomatis. Jika user menyuplai foto ke `public/gallery` & `public/news`, komponen langsung memakainya (`onError` fallback ke placeholder → tidak ada broken image).
- Nama pengurus masih placeholder → tetap tampil apa adanya; tidak mengarang nama.
- Kontak & footer tetap satu sumber `contact.json`.

## 9. Urutan Implementasi (bertahap)

1. **Fase 0** — `index.html` font links, Tailwind palette baru + fontFamily + keyframes, `index.css` base/components/animation utilities, hook `useReveal`.
2. **Fase 1** — Navbar baru + Layout; Cookie/dark mode dipertahankan.
3. **Fase 2** — Hero + Marquee + About section (Home).
4. **Fase 3** — Program carousel + Berita editorial + Galeri collage (Home).
5. **Fase 4** — Struktur section + Kontak section + Footer baru.
6. **Fase 5** — Polish halaman About/Structure/Programs/News/NewsDetail/Gallery/Contact/NotFound.
7. **Fase 6** — QA: lint, build, preview subpath `/osis-website/`, semua route, mobile 390px, reduced-motion, console errors, lalu deploy.

Setiap fase: build + cek preview lokal sebelum lanjut.

## 10. Pertanyaan Terbuka (perlu jawaban user sebelum Fase 0)

1. Gambar referensi tidak terlampir — kirim gambar referensi, atau lanjut dengan arahan teks di atas?
2. Foto dokumentasi sekolah (galeri/berita/pengurus) tidak ada di repo — sediakan file foto, atau pakai placeholder grafis dulu?
3. Nama pengurus masih `[Nama Ketua OSIS]` dsb — isi data asli sekarang atau biarkan?
4. Cakupan: redesign semua halaman sekaligus (Home + 7 halaman lain), atau iterasi Home dulu lalu halaman lain?
5. Lightbox galeri + carousel program: setuju implementasi custom (tanpa library) agar bundle tetap ringan?
