# Project Specification: OSIS SMA Angkasa 1 Jakarta Website

## 1. Project Overview
- **Name**: Website Resmi OSIS SMA Angkasa 1 Jakarta
- **Type**: Static multi-page website (SPA-like with client-side routing)
- **Target Audience**: Siswa, guru, orang tua, alumni, masyarakat umum
- **Budget**: Rp0 (fully free tier services)
- **Timeline**: Phased development

## 2. Technology Stack
| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Vite + React 18 | Fast dev, small bundle, free hosting compatible |
| Styling | Tailwind CSS v3 | Utility-first, responsive, dark mode built-in, zero runtime |
| Icons | Lucide React | Tree-shakeable, consistent, MIT license |
| Fonts | Google Fonts (Inter + Poppins) | Free, performant, professional |
| Routing | React Router v6 (HashRouter) | Works on GitHub Pages without server config |
| Content | Local JSON/Markdown files | No CMS cost, version-controlled, easy to edit |
| Images | Public folder + WebP | No external CDN cost |
| Hosting | GitHub Pages (primary) / Cloudflare Pages (backup) | Free custom domain support, HTTPS, CI/CD |
| CI/CD | GitHub Actions | Auto-deploy on push to main |

## 3. Design System

### Color Palette
```css
/* Primary Navy */
--navy-900: #0f172a;   /* Darkest - text, hero bg */
--navy-800: #1e293b;   /* Card backgrounds */
--navy-700: #334155;   /* Borders, subtle elements */

/* Accent Gold */
--gold-500: #f59e0b;   /* Primary accent - buttons, highlights */
--gold-400: #fbbf24;   /* Hover states */
--gold-100: #fef3c7;   /* Subtle backgrounds */

/* Light Blue */
--sky-500: #0ea5e9;    /* Secondary accent - links, info */
--sky-100: #e0f2fe;    /* Light backgrounds */

/* Neutrals */
--white: #ffffff;
--gray-50: #f8fafc;
--gray-100: #f1f5f9;
--gray-200: #e2e8f0;
--gray-600: #475569;
--gray-900: #0f172a;
```

### Typography
- **Headings**: Poppins (600-700 weight) - modern, geometric, school-appropriate
- **Body**: Inter (400-500 weight) - excellent readability, clean
- **Scale**: clamp() fluid typography for responsive scaling

### Spacing System
- Base unit: 4px (0.25rem)
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Consistent via Tailwind spacing scale

### Border Radius
- sm: 4px (buttons, badges)
- md: 8px (cards, inputs)
- lg: 16px (modals, large cards)
- full: 9999px (pills, avatars)

### Shadows
- Subtle: `0 1px 2px 0 rgb(0 0 0 / 0.05)`
- Card: `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`
- Elevated: `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`

### Animations
- Transition: 150-300ms ease-out
- Hover lift: `transform: translateY(-2px)` + shadow increase
- Fade in: opacity + translateY stagger for lists
- Reduced motion: respect `prefers-reduced-motion`

## 4. Information Architecture

### Pages & Routes
| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, highlights, featured programs, gallery preview |
| `/tentang` | Tentang Kami | Sejarah, visi misi, tujuan, nilai budaya |
| `/struktur` | Struktur Organisasi | Hierarchical cards: Ketua → Wakil → Sekretaris → Bendahara → Koordinator → Anggota |
| `/program` | Program Kerja | Filterable grid by category, status badges |
| `/berita` | Berita & Informasi | List + detail view, search, category filter |
| `/galeri` | Galeri | Masonry grid, lightbox, category filter |
| `/kontak` | Kontak | Info sekolah, media sosial, form (mailto fallback) |
| `*` | 404 | Custom not found with back link |

### Content Data Structure
```
/src
  /data
    profile.json          # School/OSIS identity
    officers.json         # Pengurus structure
    programs.json         # Program kerja items
    news.json             # Berita articles
    gallery.json          # Gallery images metadata
    contact.json          # Contact info
  /content
    /news                 # Markdown files for articles (optional v2)
```

## 5. Component Architecture

### Layout Components
- `Layout.jsx` - Root wrapper with Navbar, Footer, Outlet
- `Navbar.jsx` - Responsive, mobile drawer, active link highlighting
- `Footer.jsx` - School info, quick links, social, copyright
- `ScrollToTop.jsx` - Route change scroll restoration

### UI Components (Reusable)
- `Button.jsx` - Variants: primary, secondary, outline, ghost, sizes
- `Card.jsx` - Content wrapper with hover lift
- `Badge.jsx` - Status/category labels
- `Avatar.jsx` - Photo placeholder, fallback initials
- `Section.jsx` - Consistent section spacing + container
- `Container.jsx` - Max-width wrapper
- `Grid.jsx` - Responsive grid layouts
- `Modal.jsx` - Gallery lightbox, mobile menu
- `SearchInput.jsx` - Debounced search
- `FilterTabs.jsx` - Category filter pills

### Page-Specific Components
- `Hero.jsx` - Homepage hero with CTA
- `OfficerCard.jsx` - Structure page profile card
- `ProgramCard.jsx` - Program grid item
- `NewsCard.jsx` - News list item
- `NewsDetail.jsx` - Full article view
- `GalleryItem.jsx` - Masonry item + lightbox trigger
- `ContactInfo.jsx` - Contact page info blocks

## 6. Content Placeholders (Replaceable)

### School Identity (`profile.json`)
```json
{
  "schoolName": "SMA Angkasa 1 Jakarta",
  "organizationName": "OSIS SMA Angkasa 1 Jakarta",
  "shortName": "OSIS Angkasa 1",
  "tagline": "Berbakti, Berprestasi, Berkarakter",
  "logo": "/logo.svg",
  "favicon": "/favicon.ico",
  "colors": { "primary": "#0f172a", "accent": "#f59e0b" }
}
```

### Officers (`officers.json`) - Hierarchical
```json
{
  "ketua": { "name": "[Nama Ketua]", "photo": "/placeholder.svg", "bio": "...", "period": "2024/2025" },
  "wakil": { "name": "[Nama Wakil]", "photo": "/placeholder.svg", "bio": "..." },
  "sekretaris": { "name": "[Nama Sekretaris]", "photo": "/placeholder.svg", "bio": "..." },
  "bendahara": { "name": "[Nama Bendahara]", "photo": "/placeholder.svg", "bio": "..." },
  "bidang": [
    { "name": "Bidang [Nama]", "koordinator": {...}, "anggota": [{...}, {...}] }
  ]
}
```

### Programs (`programs.json`)
```json
[
  { "id": 1, "title": "[Nama Program]", "category": "Akademik|Kemahasiswaan|Sosial|Olahraga|Seni", "description": "...", "status": "Rencana|Berlangsung|Selesai", "period": "2024/2025", "images": [] }
]
```

### News (`news.json`)
```json
[
  { "id": 1, "title": "[Judul]", "slug": "judul-artikel", "category": "Pengumuman|Kegiatan|Prestasi|Info Sekolah", "excerpt": "...", "content": "...", "date": "2024-01-15", "author": "OSIS", "image": "/placeholder.svg", "featured": true }
]
```

### Gallery (`gallery.json`)
```json
[
  { "id": 1, "title": "[Judul Foto]", "category": "Kegiatan OSIS|Acara Sekolah|Ekstrakurikuler", "image": "/gallery/1.webp", "thumbnail": "/gallery/thumb/1.webp", "date": "2024-01-15" }
]
```

### Contact (`contact.json`)
```json
{
  "school": { "name": "SMA Angkasa 1 Jakarta", "address": "Jl. [Alamat Lengkap]", "phone": "[Nomor Telepon]", "email": "[Email Sekolah]" },
  "osis": { "email": "[Email OSIS]", "instagram": "@osis.angkasa1", "facebook": "", "twitter": "" },
  "mapsEmbed": "https://www.google.com/maps/embed?pb=..."
}
```

## 7. Responsive Breakpoints (Tailwind Default)
- `sm`: 640px - Mobile landscape
- `md`: 768px - Tablet
- `lg`: 1024px - Desktop
- `xl`: 1280px - Large desktop
- `2xl`: 1536px - Ultra-wide

## 8. Accessibility Checklist
- [ ] Semantic HTML5 (header, nav, main, section, article, footer)
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Alt text for all images
- [ ] Focus visible outlines
- [ ] Keyboard navigable (tab order, skip link)
- [ ] Color contrast AA (4.5:1 text, 3:1 UI)
- [ ] ARIA labels for icon-only buttons
- [ ] `prefers-reduced-motion` respected
- [ ] Language attribute (`lang="id"`)

## 9. SEO & Meta
- Unique title, description per page
- Open Graph tags (og:title, og:description, og:image, og:type)
- Twitter Card tags
- JSON-LD Organization schema
- Sitemap.xml generation (build script)
- robots.txt

## 10. Performance Targets
- LCP < 2.5s
- CLS < 0.1
- FID < 100ms
- Bundle < 150KB gzipped (excluding images)
- Images: WebP, responsive srcset, lazy loading
- Fonts: `font-display: swap`, preload critical

## 11. Folder Structure
```
osis-website/
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   ├── placeholder.svg
│   └── gallery/ (optimized images)
├── src/
│   ├── assets/ (fonts, global styles)
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   └── pages/
│   ├── data/ (JSON content files)
│   ├── hooks/ (custom hooks)
│   ├── pages/ (route components)
│   ├── utils/ (helpers, constants)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
├── AGENTS.md
├── SPEC.md (this file)
└── DEPLOY.md
```

## 12. Deployment Configuration

### GitHub Pages
- Base path: `/osis-website/` (repo name) → configure `vite.config.js` base
- Build output: `dist/`
- Workflow: `.github/workflows/deploy.yml` → `peaceiris/actions-gh-pages`

### Cloudflare Pages (Alternative)
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 18+

### Custom Domain (Future)
- CNAME file in `public/`
- DNS: CNAME → `<username>.github.io` or Cloudflare Pages domain

## 13. Development Workflow
```bash
# Install
npm install

# Dev server
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Lint
npm run lint

# Format
npm run format
```

## 14. Maintenance Guide (for README)
- Content updates: Edit JSON files in `src/data/`
- Images: Add to `public/gallery/`, update `gallery.json`
- Officers: Update `officers.json` each period
- Deploy: Push to main → auto-deploy
- Backup: Repository is the source of truth

## 15. Out of Scope (v1)
- User authentication
- Admin dashboard
- Database/CMS
- Comment system
- Newsletter subscription
- Multi-language
- Progressive Web App
- Analytics (can add GA4 free tier later)

---

**Approval Required**: Review this SPEC.md. Once approved, Phase 2 (UI Development) begins.