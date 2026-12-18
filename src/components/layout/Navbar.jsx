import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Moon, Sun } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'Struktur', to: '/struktur' },
  { label: 'Program', to: '/program' },
  { label: 'Berita', to: '/berita' },
  { label: 'Galeri', to: '/galeri' },
  { label: 'Kontak', to: '/kontak' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const saved = localStorage.getItem('osis-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = saved ? saved === 'dark' : prefersDark
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('osis-theme', next ? 'dark' : 'light')
  }

  const handleNavClick = (event, to) => {
    const onSamePage = location.pathname === to
    setOpen(false)
    if (!onSamePage) return
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (window.location.hash !== `#${to}`) {
      window.history.replaceState(null, '', `#${to}`)
    }
    navigate(to)
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 nav-shell ${
        scrolled ? 'shadow-[0_1px_0_rgba(31,30,27,0.06)]' : ''
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="group flex shrink-0 items-baseline gap-3"
          aria-label="OSIS SMA Angkasa 1 Jakarta — beranda"
        >
          <span className="font-display text-[15px] font-bold uppercase leading-none tracking-[-0.02em] text-ink">
            OSIS
          </span>
          <span className="hidden h-3 w-px bg-ink/25 sm:block" aria-hidden="true" />
          <span className="hidden font-sans text-[9px] font-medium uppercase leading-none tracking-[0.2em] text-ink/50 transition-colors group-hover:text-ink sm:block">
            SMA Angkasa 1 Jakarta
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={(e) => handleNavClick(e, item.to)}
              className="nav-link"
              data-active={location.pathname === item.to ? 'true' : 'false'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center border border-ink/20 text-ink/60 transition-colors hover:border-ink hover:text-ink"
            aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center border border-ink/20 text-ink/70 transition-colors hover:border-ink hover:text-ink lg:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-ink/10 bg-paper lg:hidden"
        >
          <nav className="container-wide py-2" aria-label="Navigasi seluler">
            {NAV_ITEMS.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={(e) => handleNavClick(e, item.to)}
                className="mobile-nav-link last:border-b-0"
                data-active={location.pathname === item.to ? 'true' : 'false'}
              >
                <span>{item.label}</span>
                <span className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ink/35">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </nav>
          <div className="container-wide flex items-center justify-between border-t border-ink/10 py-4">
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-ink/40">
              SMA Angkasa 1 Jakarta
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-ink/40">
              OSIS
            </span>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
