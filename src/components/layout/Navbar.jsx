import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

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
      // Preserve history.state (React Router stores usr key there)
      window.history.replaceState({ ...window.history.state }, '', `#${to}`)
    }
    navigate(to)
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 nav-shell ${scrolled ? 'shadow-[0_1px_0_rgba(var(--hair-rgb),0.06)]' : ''}`}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="group flex shrink-0 items-baseline gap-3"
          aria-label="OSIS SMA Angkasa 1 Jakarta — beranda"
        >
          <span className="font-display text-[15px] font-bold uppercase leading-none tracking-[-0.02em] text-charcoal">
            OSIS
          </span>
          <span className="hidden h-3 w-px bg-charcoal/20 sm:block" aria-hidden="true" />
          <span className="hidden font-grotesk text-micro font-medium uppercase leading-none tracking-[0.18em] text-charcoal/50 transition-colors group-hover:text-charcoal sm:block">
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
            className="grid h-9 w-9 place-items-center border-2 border-charcoal/20 text-charcoal/60 transition-all duration-200 hover:border-charcoal hover:text-charcoal hover:bg-sky/50"
            aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          >
            {dark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center border-2 border-charcoal/20 text-charcoal/70 transition-all duration-200 hover:border-charcoal hover:text-charcoal hover:bg-sky/50 lg:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-charcoal/10 bg-sky lg:hidden"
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
                <span className="font-grotesk text-micro font-medium uppercase tracking-[0.18em] text-charcoal/35">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </nav>
          <div className="container-wide flex items-center justify-between border-t border-charcoal/10 py-4">
            <span className="font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/40">
              SMA Angkasa 1 Jakarta
            </span>
            <span className="font-grotesk text-micro uppercase tracking-[0.18em] text-charcoal/40">
              OSIS
            </span>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
