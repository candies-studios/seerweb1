import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only at build time (scripts/prerender.mjs) to turn each page into plain HTML for search engines.
export function render(path) {
  return renderToString(<App initialPath={path} />)
}
