import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Moon, Sun } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang Kami' },
  { to: '/struktur', label: 'Struktur' },
  { to: '/program', label: 'Program Kerja' },
  { to: '/berita', label: 'Berita' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kontak', label: 'Kontak' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('theme') === 'dark'
  })
  const { pathname } = useLocation()

  const handleNavClick = (to) => (event) => {
    setOpen(false)
    if (to !== pathname) return
    // Already on this page: no route change, so scroll back to the top smoothly.
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (window.location.hash !== `#${to}`) {
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#${to}`)
    }
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-aqua/95 backdrop-blur dark:bg-[#17201f]">
      <div className="container-wide flex h-[70px] items-center justify-between gap-4 sm:h-[78px]">
        <Link to="/" className="group flex items-center gap-3" aria-label="OSIS SMA Angkasa 1 Jakarta — Beranda">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-ink bg-cream shadow-hard-sm transition-transform duration-200 group-hover:-rotate-6 sm:h-11 sm:w-11">
            <img src="/osis-website/logo.svg" alt="" className="h-7 w-7 object-contain" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[17px] tracking-tight sm:text-lg">OSIS</span>
            <span className="mt-1 block font-grotesk text-[9px] font-bold uppercase tracking-[0.2em] text-ink/60 dark:text-cream/60">
              SMA Angkasa 1 Jakarta
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={handleNavClick(item.to)}
              className={({ isActive }) =>
                `rounded-full border-2 px-3 py-1.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.08em] transition-all duration-200 ${
                  isActive
                    ? 'border-ink bg-osis text-ink shadow-hard-sm'
                    : 'border-transparent text-ink/75 hover:-translate-y-0.5 hover:border-ink hover:bg-cream hover:text-ink dark:text-cream/75 dark:hover:bg-cream dark:hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-cream text-ink transition-transform duration-200 hover:-rotate-12 hover:bg-butter dark:border-cream dark:bg-transparent dark:text-cream"
            aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            aria-pressed={dark}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-osis text-ink lg:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full max-h-[calc(100vh-70px)] overflow-y-auto border-b-2 border-ink bg-cream px-5 pb-8 pt-4 lg:hidden dark:bg-[#1c1c1c]"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col">
            {NAV_ITEMS.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={handleNavClick(item.to)}
                className={({ isActive }) =>
                  `flex items-baseline justify-between gap-4 border-b-2 border-ink/10 py-3 font-display text-2xl transition-colors dark:border-cream/15 ${
                    isActive ? 'text-osis' : 'text-ink dark:text-cream'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-grotesk text-[10px] font-bold tracking-[0.2em] text-ink/40 dark:text-cream/40">
                  0{i + 1}
                </span>
              </NavLink>
            ))}
          </nav>
          <p className="mt-6 font-grotesk text-[10px] font-bold uppercase tracking-[0.24em] text-ink/50 dark:text-cream/50">
            Berbakti · Berprestasi · Berkarakter
          </p>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
