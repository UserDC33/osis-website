/**
 * Hash routing helpers.
 *
 * The site uses HashRouter, so the URL hash is the route (`#/`, `#/tentang`, ...).
 * Plain anchors such as `#main` or `#galeri` are NOT routes — before this helper
 * existed, HashRouter parsed them as a route path (`/main`), matched no route and
 * rendered the 404 page. These helpers translate anchor links into real routes
 * (and scroll to the matching element when one exists).
 */

export const LEGACY_ANCHORS = {
  main: '/',
  content: '/',
  beranda: '/',
  home: '/',
  hero: '/',
  tentang: '/tentang',
  about: '/tentang',
  'tentang-kami': '/tentang',
  struktur: '/struktur',
  structure: '/struktur',
  'struktur-organisasi': '/struktur',
  program: '/program',
  programs: '/program',
  'program-kerja': '/program',
  berita: '/berita',
  news: '/berita',
  'berita-terbaru': '/berita',
  galeri: '/galeri',
  gallery: '/galeri',
  kontak: '/kontak',
  contact: '/kontak',
}

/** Normalised anchor key from a hash string, or null when the hash is a route. */
export function readAnchorKey(hashString) {
  const raw = String(hashString || '').replace(/^#/, '')
  if (!raw || raw.startsWith('/')) return null
  try {
    return decodeURIComponent(raw).trim().toLowerCase()
  } catch {
    return raw.trim().toLowerCase()
  }
}

export function routeForAnchor(key) {
  if (!key) return null
  return LEGACY_ANCHORS[key] || null
}

/**
 * Rewrites a legacy anchor hash (`#main`) to a real route hash (`#/`) before the
 * router mounts, so the first paint never shows a 404. Returns the element id to
 * scroll to once React has rendered (or null).
 */
export function normalizeAnchorHash() {
  const key = readAnchorKey(window.location.hash)
  if (!key) return null

  const route = LEGACY_ANCHORS[key] || '/'
  const targetId = document.getElementById(key) ? key : null
  const url = `${window.location.pathname}${window.location.search}#${route}`

  // replaceState keeps browser history clean (no extra entry for the redirect).
  window.history.replaceState(window.history.state, '', url)

  return { route, anchor: targetId, key }
}

/** Scroll to an element id, offset for the sticky navbar. */
export function scrollToAnchor(id, { smooth = true } = {}) {
  const el = document.getElementById(id)
  if (!el) return false

  const header = document.querySelector('header')
  const offset = (header ? header.offsetHeight : 0) + 12
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: smooth && !reduceMotion ? 'smooth' : 'auto',
  })
  return true
}
