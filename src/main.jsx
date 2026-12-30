import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// Pages are pre-rendered at build time; take over that HTML instead of drawing it again.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
