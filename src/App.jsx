import React, { useEffect } from 'react'
import { HashRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Structure from './pages/Structure'
import Programs from './pages/Programs'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { readAnchorKey, routeForAnchor, scrollToAnchor } from './lib/hashAnchors'

/**
 * Catch-all for hashes that are anchors rather than routes (`#main`, `#galeri`).
 * The initial load is normalised in main.jsx; this handles runtime hash edits
 * (typing in the address bar, old bookmarks, back/forward to an anchor).
 */
function RouteFallback() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const key = readAnchorKey(`#${pathname.replace(/^\//, '')}`)
  const target = routeForAnchor(key)

  useEffect(() => {
    if (!target) return undefined
    navigate(target, { replace: true })
    if (document.getElementById(key)) {
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToAnchor(key))
      })
      return () => window.cancelAnimationFrame(frame)
    }
    return undefined
  }, [navigate, target, key])

  if (target) return null
  return <NotFound />
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tentang" element={<About />} />
          <Route path="struktur" element={<Structure />} />
          <Route path="program" element={<Programs />} />
          <Route path="berita" element={<News />} />
          <Route path="berita/:slug" element={<NewsDetail />} />
          <Route path="galeri" element={<Gallery />} />
          <Route path="kontak" element={<Contact />} />
          <Route path="*" element={<RouteFallback />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App