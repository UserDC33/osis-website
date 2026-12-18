# DEPLOY.md — Panduan Deployment

## GitHub Pages (Rekomendasi Utama)

### Persiapan Repository
1. Buat repository baru di GitHub: `osis-website`
2. Clone ke lokal:
   ```bash
   git clone https://github.com/USERNAME/osis-website.git
   cd osis-website
   ```
3. Copy semua file proyek ke folder repository
4. Commit & push:
   ```bash
   git add .
   git commit -m "feat: initial commit OSIS website"
   git push origin main
   ```

### Aktifkan GitHub Pages
1. Buka repository di GitHub
2. Settings → Pages
3. Source: "GitHub Actions"
4. Workflow akan otomatis jalan saat push ke `main`

### Konfigurasi Base Path (Penting!)
File `vite.config.js` sudah dikonfigurasi:
```js
base: '/osis-website/' // Ganti ke '/' jika pakai custom domain root
```
- Jika deploy ke `username.github.io/osis-website/` → gunakan `/osis-website/`
- Jika pakai custom domain root → ganti ke `'/'`

### URL Website
Setelah deploy berhasil: `https://USERNAME.github.io/osis-website/`

---

## Cloudflare Pages (Alternatif)

### Via Dashboard
1. Login ke Cloudflare Dashboard
2. Pages → Create a project → Connect to Git
3. Pilih repository GitHub
4. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (atau folder project jika monorepo)
5. Save and Deploy

### Via Wrangler CLI
```bash
npm install -g wrangler
wrangler login
wrangler pages deploy dist --project-name=osis-website
```

### Custom Domain
1. Custom domains → Add custom domain
2. Tambah DNS record di registrar domain:
   - Type: CNAME
   - Name: @ (atau subdomain)
   - Target: `osis-website.pages.dev`

---

## Custom Domain (GitHub Pages)

### Setup DNS
Tambahkan record di DNS provider:
```
Type: CNAME
Name: @ (root) atau subdomain (osis)
Value: USERNAME.github.io
```

### Setup Repository
1. Buat file `public/CNAME` berisi domain Anda:
   ```
   osis.angkasa1.sch.id
   ```
2. Settings → Pages → Custom domain → isi domain → Save
3. Centang "Enforce HTTPS"

---

## Verifikasi Deployment

### Checklist Post-Deploy
- [ ] Website load dengan benar
- [ ] Semua halaman accessible
- [ ] Navigasi berfungsi
- [ ] Gambar tampil (check path gambar)
- [ ] Dark mode toggle bekerja
- [ ] Responsive di mobile
- [ ] Console browser bersih
- [ ] HTTPS aktif (padlock icon)

### Common Issues

**Gambar tidak tampil:**
- Pastikan path di JSON menggunakan `/gallery/...` (leading slash)
- File fisik ada di `public/gallery/`
- Rebuild & redeploy

**Routing 404 di subpath:**
- Pastikan pakai `HashRouter` (sudah di `App.jsx`)
- Atau setup redirect rules di hosting

**Styles broken:**
- Check `vite.config.js` base path sesuai deployment URL
- Clear browser cache

**Build gagal di Actions:**
- Check Node version (gunakan 18+ atau 20)
- `npm ci` butuh `package-lock.json` commit
- Check memory limit (tambah `NODE_OPTIONS=--max-old-space-size=4096`)

---

## Update & Maintenance

### Update Konten Rutin
```bash
# Edit data di src/data/*.json
# Tambah gambar ke public/gallery/
git add .
git commit -m "content: update berita dan galeri"
git push origin main
# Auto-deploy via GitHub Actions
```

### Update Dependencies
```bash
npm update
npm audit fix
# Test build lokal
npm run build
npm run preview
# Commit & push
```

### Rollback
Di GitHub Actions → Pilih run sebelumnya → Re-run deploy

---

## Monitoring (Gratis)

### Uptime
- UptimeRobot (gratis 50 monitors)
- StatusCake

### Analytics (Optional)
- Google Analytics 4 (gratis)
- Plausible (self-hosted)
- Umami (self-hosted)

---

## Emergency Contacts
Jika ada masalah deployment:
1. Check GitHub Actions logs
2. Check browser console
3. Verify `vite.config.js` base path
4. Verify `public/CNAME` untuk custom domain

---

**Budget: Rp0** ✅ Semua layanan di atas gratis (GitHub Pages, Cloudflare Pages, DNS).