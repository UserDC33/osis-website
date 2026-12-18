import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { normalizeAnchorHash } from './lib/hashAnchors'

// `#main`, `#galeri`, ... are anchors, not routes. Rewrite them to the matching
// route hash before HashRouter mounts so a stale anchor link never renders a 404.
const initialAnchor = normalizeAnchorHash()
if (initialAnchor && initialAnchor.anchor) {
  window.__initialAnchor = initialAnchor.anchor
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)