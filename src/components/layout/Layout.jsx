import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import useReveal from '../../hooks/useReveal'
import { scrollToAnchor } from '../../lib/hashAnchors'

function Layout() {
  const { pathname, hash } = useLocation()
  useReveal(pathname)

  // Scroll to top on page change; honour a pending anchor from an `#main` style URL.
  useEffect(() => {
    const pending = window.__initialAnchor
    window.__initialAnchor = null

    if (pending) {
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToAnchor(pending))
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (hash) return undefined
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  const skipToContent = () => {
    const main = document.getElementById('main')
    if (main) main.focus({ preventScroll: true })
    scrollToAnchor('main')
  }

  return (
    <div className="flex min-h-screen flex-col">
      <button type="button" className="skip-link" onClick={skipToContent}>
        Lewati ke konten utama
      </button>
      <Navbar />
      <main id="main" tabIndex={-1} key={pathname} className="flex-1 animate-page-in outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
