import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Users, Layers, Calendar, Newspaper, Images, Mail, Moon, Sun } from 'lucide-react'
import clsx from 'clsx'

function Navbar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = React.useState(false)
  const [darkMode, setDarkMode] = React.useState(false)

  React.useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
    if (isDark) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('darkMode', 'false')
    }
  }

  const navItems = [
    { path: '/', label: 'Beranda', icon: <Home className="w-4 h-4" /> },
    { path: '/tentang', label: 'Tentang Kami', icon: <Users className="w-4 h-4" /> },
    { path: '/struktur', label: 'Struktur', icon: <Layers className="w-4 h-4" /> },
    { path: '/program', label: 'Program Kerja', icon: <Calendar className="w-4 h-4" /> },
    { path: '/berita', label: 'Berita', icon: <Newspaper className="w-4 h-4" /> },
    { path: '/galeri', label: 'Galeri', icon: <Images className="w-4 h-4" /> },
    { path: '/kontak', label: 'Kontak', icon: <Mail className="w-4 h-4" /> },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md border-b border-gray-200 dark:border-navy-700">
        <div className="container-narrow">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-white font-bold text-sm">OSIS</span>
              </div>
              <div>
                <div className="font-heading font-bold text-navy-900 dark:text-white text-sm leading-tight">
                  OSIS SMA Angkasa 1
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Jakarta</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={clsx(
                    'flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive(item.path)
                      ? 'bg-gold-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800'
                  )}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="ml-4 p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 md:hidden">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-navy-900 border-t border-gray-200 dark:border-navy-700">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={clsx(
                    'flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-colors',
                    isActive(item.path)
                      ? 'bg-gold-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800'
                  )}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Skip to main content link for accessibility */}
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
    </>
  )
}

export default Navbar