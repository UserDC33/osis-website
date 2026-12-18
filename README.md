# Website Resmi OSIS SMA Angkasa 1 Jakarta

Website resmi Organisasi Siswa Intra Sekolah (OSIS) SMA Angkasa 1 Jakarta. Dibangun dengan teknologi modern, gratis, dan mudah dikelola.

## 🚀 Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **Routing**: React Router v6 (HashRouter)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter + Poppins)
- **Hosting**: GitHub Pages (gratis)
- **CI/CD**: GitHub Actions

## 📁 Struktur Proyek
```
osis-website/
├── public/                 # Static assets
│   ├── favicon.ico
│   ├── logo.svg
│   ├── placeholder.svg
│   └── gallery/           # Optimized images (WebP)
├── src/
│   ├── assets/            # Fonts, global styles
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, Layout, ScrollToTop
│   │   ├── ui/            # Button, Card, Badge, Avatar, Modal, etc.
│   │   └── pages/         # Page-specific components
│   ├── data/              # JSON content files (single source of truth)
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Route components
│   ├── utils/             # Helper functions
│   ├── App.jsx            # Router + providers
│   ├── main.jsx           # Entry point
│   └── index.css          # Tailwind + global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
├── SPEC.md                # Project specification
└── DEPLOY.md              # Deployment guide
```

## 🛠 Development

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm 9+

### Install
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Buka http://localhost:5173

### Build Production
```bash
npm run build
```
Output di folder `dist/`

### Preview Build
```bash
npm run preview
```

### Lint & Format
```bash
npm run lint      # ESLint
npm run format    # Prettier
```

## 📝 Manajemen Konten

Semua konten website dikelola melalui file JSON di `src/data/`:

| File | Deskripsi |
|------|-----------|
| `profile.json` | Identitas sekolah & OSIS |
| `officers.json` | Struktur pengurus |
| `programs.json` | Program kerja |
| `news.json` | Berita & informasi |
| `gallery.json` | Dokumentasi foto |
| `contact.json` | Informasi kontak |

**Cara update konten:**
1. Edit file JSON yang sesuai
2. Tambah gambar ke `public/gallery/` jika perlu
3. Jalankan `npm run build` untuk verifikasi
4. Commit & push → auto deploy

## 🎨 Design System

### Warna Utama
- **Navy**: `#0f172a` (primary), `#1e293b` (card), `#334155` (border)
- **Gold**: `#f59e0b` (accent), `#fbbf24` (hover), `#fef3c7` (light)
- **Sky**: `#0ea5e9` (secondary), `#e0f2fe` (light)

### Tipografi
- **Heading**: Poppins (600-700)
- **Body**: Inter (400-500)

### Dark Mode
- Toggle di navbar
- Preferensi tersimpan di localStorage
- Default: light mode

## ♿ Aksesibilitas
- Semantic HTML5
- Heading hierarchy benar
- Alt text semua gambar
- Focus visible states
- Keyboard navigable
- Color contrast AA
- Respects `prefers-reduced-motion`

## 🚀 Deployment

### GitHub Pages (Otomatis)
1. Push ke branch `main`
2. GitHub Actions build & deploy ke `gh-pages` branch
3. Live di: `https://<username>.github.io/osis-website/`

### Konfigurasi Manual
```bash
# Build
npm run build

# Deploy manual ke GitHub Pages
npx gh-pages -d dist
```

### Custom Domain (Opsional)
1. Tambah file `public/CNAME` berisi domain (contoh: `osis.angkasa1.sch.id`)
2. Setup DNS: CNAME → `<username>.github.io`
3. Enable "Enforce HTTPS" di repo settings

## 📋 Checklist Sebelum Deploy
- [ ] `npm run build` sukses tanpa error
- [ ] `npm run lint` bersih
- [ ] Test responsive: mobile (375px), tablet (768px), desktop (1024px+)
- [ ] Test dark mode semua halaman
- [ ] Test keyboard navigation
- [ ] Console browser bersih (no errors)
- [ ] Semua link & navigasi berfungsi
- [ ] Gambar optimized (WebP, lazy load)

## 🔧 Maintenance

### Update Pengurus (Setiap Periode)
```bash
# Edit src/data/officers.json
# Commit: "content: update officers for 2025/2026 period"
```

### Tambah Berita/Kegiatan
```bash
# Edit src/data/news.json atau programs.json
# Tambah foto ke public/gallery/
# Update gallery.json jika perlu
```

### Backup
Repository Git = single source of truth. Clone untuk backup lokal.

## 📄 Lisensi
MIT License — bebas digunakan, dimodifikasi, didistribusikan untuk keperluan OSIS SMA Angkasa 1 Jakarta.

## 🤝 Kontribusi
1. Fork repository
2. Buat branch: `git checkout -b feat/nama-fitur`
3. Commit: `git commit -m 'feat: deskripsi singkat'`
4. Push: `git push origin feat/nama-fitur`
5. Buat Pull Request

## 📞 Kontak
- **OSIS SMA Angkasa 1 Jakarta**
- Instagram: `@osis.angkasa1` (placeholder)
- Email: `osis@angkasa1.sch.id` (placeholder)

---

**Dibangun dengan ❤️ untuk OSIS SMA Angkasa 1 Jakarta**