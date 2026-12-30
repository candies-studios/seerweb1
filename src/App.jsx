import { useEffect, useState } from 'react'
import { asset, clients, editions, faqs, industries, platformInfo, solutions, steps } from './content.js'
import { SEO } from './seo.js'

const PHONE = '+91-22-62466246'
const PHONE_ALT = '+91 9999266246'
const EMAIL = 'sales@visionsol.in'
const ADDRESS = 'Office No. 1902, G Square Business Park, Sector 30A, Vashi, Navi Mumbai 400703, Maharashtra'
const tel = (n) => `tel:${n.replace(/[^+\d]/g, '')}`

// Each menu item is its own page at a real address (/solutions/), so Google can list every page on its own.
// The build pre-renders each page to plain HTML; in the browser, internal links switch pages without a reload.
const NAV = [
  ['Home', '/'],
  ['Solutions', '/solutions/'],
  ['Platforms', '/platforms/'],
  ['Industries', '/industries/'],
  ['Pricing', '/pricing/'],
  ['About', '/about/'],
  ['Contact', '/contact/'],
]
const norm = (p) => (p || '/').split(/[?#]/)[0].replace(/\/+$/, '') || '/'
const hrefOf = (route) => (route === '/' ? '/' : `${route}/`)

function useRoute(initialPath) {
  const read = () => {
    // old #/pricing links still work: move them to /pricing/
    const h = window.location.hash
    if (h.startsWith('#/')) {
      const r = norm(h.slice(1))
      window.history.replaceState(null, '', hrefOf(r))
      return r
    }
    return norm(window.location.pathname)
  }
  const [route, setRoute] = useState(() => (typeof window === 'undefined' ? norm(initialPath) : read()))
  useEffect(() => {
    const go = () => setRoute(read())
    const click = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="/"]')
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      e.preventDefault()
      if (a.getAttribute('href') !== window.location.pathname) window.history.pushState(null, '', a.getAttribute('href'))
      go()
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', go)
    document.addEventListener('click', click)
    return () => {
      window.removeEventListener('popstate', go)
      document.removeEventListener('click', click)
    }
  }, [])
  return route
}

/* ---------- icons (simple line icons, 24px grid) ---------- */
const P = {
  erp: 'M4 5h16v14H4zM4 9h16M9 9v10',
  custom: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
  cloud: 'M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5a4.8 4.8 0 0 1-.5 9.5z',
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6',
  ai: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z',
  support: 'M4 13a8 8 0 0 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-6H4zM20 13v4a2 2 0 0 1-2 2h-1v-6h3zM17 19c0 1.5-2 2-5 2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  phone: 'M5 4h3l1.6 4-2 1.3a11 11 0 0 0 5.1 5.1L14 12.4l4 1.6v3a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  plus: 'M12 5v14M5 12h14',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.7 5.7 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.7-3.7-9S9.5 5.6 12 3z',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  factory: 'M3 20V10l5 3V10l5 3V10l5 3V4h3v16zM7 17h2M12 17h2M17 17h2',
  bag: 'M5 8h14l-1 12H6zM9 8V6.5a3 3 0 0 1 6 0V8',
  pill: 'M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7zM8.5 8.5l7 7',
  truck: 'M2 6h11v10H2zM13 10h4l3 3v3h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  briefcase: 'M3 8h18v11H3zM9 8V5h6v3M3 13h18',
  cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v5',
  crm: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2.2.2-1.4-1.4L16.6 4.6l-3-1-1 2h-1.2l-1-2-3 1 .2 2.2L6.2 8.2 4 8 3 11l2 1v0l-2 1 1 3 2.2-.2 1.4 1.4-.2 2.2 3 1 1-2h1.2l1 2 3-1-.2-2.2 1.4-1.4 2.2.2 1-3z',
}
const IND_ICONS = { Manufacturing: 'factory', Retail: 'bag', Pharma: 'pill', 'FMCG & Distribution': 'truck', Services: 'briefcase', Education: 'cap' }

/* brand glyphs for the footer */
const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/SeerwebERPSolutions/', <path key="f" d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.6h-2.5C11.9 2.6 10.6 4.2 10.6 6.6v1.9H8v3h2.6V21H14v-9.5h2.6l.4-3z" fill="currentColor" />],
  ['Instagram', 'https://www.instagram.com/seerweb_?igsh=MXg2d2doaTNuem4wdA%3D%3D', <g key="i" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></g>],
  ['YouTube', 'https://www.youtube.com/channel/UCc87Rt4RHD4As-WxWF66RDw', <g key="y"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" /><path d="M10 9l5 3-5 3z" fill="var(--navy)" /></g>],
  ['LinkedIn', 'https://www.linkedin.com/company/vision-solutions-tally', <path key="l" d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM9.5 9H13v1.6c.5-.9 1.7-1.9 3.6-1.9 3.6 0 4.2 2.3 4.2 5.4V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H9.5z" fill="currentColor" />],
  ['X (Twitter)', 'https://x.com/VisionSolTally', <path key="x" d="M17.6 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.6 4.7H5.8z" fill="currentColor" />],
]
const Icon = ({ d, size = 22, sw = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={P[d]} />
  </svg>
)
const SOLUTION_ICONS = ['erp', 'custom', 'cloud', 'people', 'ai', 'support']
const PLATFORM_DETAIL = {
  TallyPrime: ['Silver (single user) and Gold (multi-user) editions', 'GST, e-invoicing and e-way bills', 'Inventory, payroll and MIS reports'],
  'TallyPrime Server': ['High-concurrency access for large teams', 'Centralised data with role-based security', 'Monitoring and access control'],
  'Spine HRMS': ['Payroll, attendance and leave', 'PF, ESI and TDS compliance', 'Employee self-service'],
  'Pucho AI': ['AI-assisted customer engagement', 'Lead capture and follow-up', 'Automated approvals and reminders'],
  'Tally Cloud': ['Tally on the cloud, from any device', 'Tally Virtual User (TVU) licences', 'Multi-branch data synchronisation'],
}
const PLATFORM_ICONS = { TallyPrime: 'erp', 'TallyPrime Server': 'layers', 'Spine HRMS': 'people', 'Pucho AI': 'ai', 'Tally Cloud': 'cloud' }

/* ---------- header ---------- */
function Header({ route }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <div className="topbar">
        <div className="wrap topbar__in">
          <span className="topbar__badge"><Icon d="star" size={14} sw={1.8} /> Authorised 5-Star Certified Tally Partner</span>
          <span className="topbar__links">
            <a href={tel(PHONE)}><Icon d="phone" size={14} /> {PHONE}</a>
            <a href={`mailto:${EMAIL}`}><Icon d="mail" size={14} /> {EMAIL}</a>
          </span>
        </div>
      </div>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap header__in">
          <a href="/" className="brand" aria-label="Seerweb ERP Solution, home">
            <img src={asset('seerweb-logo.webp')} alt="Seerweb ERP Solution Pvt. Ltd." />
          </a>
          <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className={norm(h) === route ? 'is-active' : ''} aria-current={norm(h) === route ? 'page' : undefined} onClick={() => setOpen(false)}>{l}</a>
            ))}
            <a href="/contact/" className="btn btn--primary nav__cta-m" onClick={() => setOpen(false)}>Talk to an expert</a>
          </nav>
          <div className="header__right">
            <a href="/contact/" className="btn btn--primary header__cta">Talk to an expert</a>
            <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
              <Icon d={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

/* ---------- hero ---------- */
// Hero visual: Seerweb at the centre. Inner circle: the five platforms we implement, 72° apart.
// Outer circle: the five solutions we deliver, set exactly between them. Every component is linked to the logo.
// Radii are fractions of the diagram width; the diagram is HUB_H wide-units tall, so both rings are true circles.
const HUB_H = 0.95
const HUB_RI = 0.27
const HUB_RO = 0.43
const place = (deg, r) => {
  const a = (deg * Math.PI) / 180
  return { left: 50 + r * 100 * Math.cos(a), top: 50 + (r / HUB_H) * 100 * Math.sin(a) }
}
const HUB = [
  ...[
    ['TallyPrime', 'Accounting & GST'],
    ['TallyPrime Server', 'Multi-user scale'],
    ['Tally Cloud', 'Access anywhere'],
    ['Spine HRMS', 'Payroll & HR'],
    ['Pucho AI', 'Automation'],
  ].map(([n, x], i) => ({ k: 'p', n, x, ...place(-90 + i * 72, HUB_RI) })),
  ...[
    ['CRM', 'crm'],
    ['Custom Development', 'code'],
    ['AI Solutions', 'ai'],
    ['HRMS Solutions', 'people'],
    ['Tally Customization', 'gear'],
  ].map(([n, x], i) => ({ k: 's', n, x, ...place(-54 + i * 72, HUB_RO) })),
]

function HubDiagram() {
  return (
    <div className="hubwrap">
      <div className="hub" aria-label="Seerweb at the centre, linked to the platforms it implements (TallyPrime, TallyPrime Server, Tally Cloud, Spine HRMS, Pucho AI) and the solutions it delivers (CRM, custom development, AI solutions, HRMS solutions, Tally customization)">
        <svg className="hub__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ln" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
              <stop offset="0" stopColor="#00AEE4" />
              <stop offset="1" stopColor="#62518F" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="50" rx={HUB_RO * 100} ry={(HUB_RO / HUB_H) * 100} className="hub__ring" />
          <ellipse cx="50" cy="50" rx={HUB_RI * 100} ry={(HUB_RI / HUB_H) * 100} className="hub__ring hub__ring--in" />
          {HUB.map((h) => (
            <line key={h.n} x1="50" y1="50" x2={h.left} y2={h.top} stroke="url(#ln)" className={`hub__line ${h.k === 's' ? 'hub__line--s' : ''}`} />
          ))}
        </svg>
        <div className="hub__core">
          <img src={asset('seerweb-mark.webp')} alt="" />
          <span>Seerweb</span>
        </div>
        {HUB.map((h, i) =>
          h.k === 'p' ? (
            <div key={h.n} className="hub__node" style={{ left: `${h.left}%`, top: `${h.top}%`, animationDelay: `${i * 0.07}s` }}>
              <strong>{h.n}</strong>
              <small>{h.x}</small>
            </div>
          ) : (
            <div key={h.n} className="hub__sol" style={{ left: `${h.left}%`, top: `${h.top}%`, animationDelay: `${i * 0.07}s` }}>
              <Icon d={h.x} size={15} sw={1.8} />
              <span>{h.n}</span>
            </div>
          ),
        )}
      </div>
      <div className="hub__legend" aria-hidden="true">
        <span><i className="lg lg--p" /> Platforms we implement</span>
        <span><i className="lg lg--s" /> Solutions we deliver</span>
      </div>
      <ul className="hub__chips">
        {HUB.filter((h) => h.k === 's').map((h) => (
          <li key={h.n}><Icon d={h.x} size={15} sw={1.8} /> {h.n}</li>
        ))}
      </ul>
    </div>
  )
}

// Isometric version of the hub (after the reference image): a tilted grid floor, glass tiles and a raised centre.
// Platforms (inner ring) are stacked double tiles; solutions (outer ring) are single tiles. Labels stand upright.
const ISO_RI = 0.27
const ISO_RO = 0.43
const isoAt = (deg, r) => {
  const a = (deg * Math.PI) / 180
  return { x: 50 + r * 100 * Math.cos(a), y: 50 + r * 100 * Math.sin(a) }
}
const ISO = [
  ...['TallyPrime', 'TallyPrime Server', 'Tally Cloud', 'Spine HRMS', 'Pucho AI'].map((n, i) => ({ k: 'p', n, tone: i % 2 ? 'v' : 'c', ...isoAt(-90 + i * 72, ISO_RI) })),
  ...[['CRM', 'crm'], ['Custom Development', 'code'], ['AI Solutions', 'ai'], ['HRMS Solutions', 'people'], ['Tally Customization', 'gear']].map(([n, ic], i) => ({ k: 's', n, ic, ...isoAt(-54 + i * 72, ISO_RO) })),
]

function IsoHub() {
  return (
    <div className="isowrap">
      <div className="iso" aria-label="Seerweb at the centre, linked to the platforms it implements (TallyPrime, TallyPrime Server, Tally Cloud, Spine HRMS, Pucho AI) and the solutions it delivers (CRM, custom development, AI solutions, HRMS solutions, Tally customization)">
        <div className="iso__plane">
          <div className="iso__grid" aria-hidden="true" />
          <svg className="iso__lines" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="isoln" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
                <stop offset="0" stopColor="#00AEE4" />
                <stop offset="1" stopColor="#62518F" />
              </linearGradient>
            </defs>
            {ISO.map((t) => (
              <g key={t.n} className={t.k === 's' ? 'iso__ln--s' : ''}>
                <line x1="50" y1="50" x2={t.x} y2={t.y} stroke="url(#isoln)" className="iso__ln" />
                <circle cx={t.x} cy={t.y} r="0.9" className="iso__dot" />
              </g>
            ))}
          </svg>
          <div className="iso__hub" aria-hidden="true"><i /><i /></div>
          {ISO.map((t, i) => (
            <div key={t.n} className={`iso__tile iso__tile--${t.k} ${t.tone === 'v' ? 'is-v' : ''}`} style={{ left: `${t.x}%`, top: `${t.y}%`, animationDelay: `${i * 0.06}s` }}>
              {t.k === 'p' && <span className="iso__layer iso__layer--base" />}
              <span className="iso__layer iso__layer--top">
                <b /><b /><b />
              </span>
            </div>
          ))}
          {ISO.map((t) => (
            <div key={`${t.n}-l`} className={`iso__label iso__label--${t.k}`} style={{ left: `${t.x}%`, top: `${t.y}%` }}>
              <span>{t.k === 's' && <Icon d={t.ic} size={13} sw={1.9} />}{t.n}</span>
            </div>
          ))}
          <div className="iso__logo">
            <span><img src={asset('seerweb-mark.webp')} alt="" /></span>
          </div>
        </div>
      </div>
      <div className="hub__legend" aria-hidden="true">
        <span><i className="lg lg--p" /> Platforms we implement</span>
        <span><i className="lg lg--s" /> Solutions we deliver</span>
      </div>
      <ul className="hub__chips">
        {ISO.filter((t) => t.k === 's').map((t) => (
          <li key={t.n}><Icon d={t.ic} size={15} sw={1.8} /> {t.n}</li>
        ))}
      </ul>
    </div>
  )
}

// Hero visual (after the "operational core" reference): a raised two-tier disc with the Seerweb logo,
// six cards around it joined by curved connectors. Five partner platforms, plus one card for our solutions.
// Geometry is in units of the diagram width (the box is 100 wide by 104 tall); the SVG uses the same units.
const ERP_CARDS = [
  { n: 'TallyPrime', ic: 'erp', sub: ['Accounting · GST', 'Inventory · MIS'], x: 50, y: 13, d: 'M50 39 V 25.5', a: [50, 39], b: [50, 25.5] },
  { n: 'TallyPrime Server', ic: 'layers', sub: ['Multi-user · Security', 'Monitoring'], x: 87.5, y: 33, d: 'M69 52 C 72 52, 71.5 33, 75.5 33', a: [69, 52], b: [75.5, 33] },
  { n: 'Tally Cloud', ic: 'cloud', sub: ['Remote access · TVU', 'Multi-branch sync'], x: 87.5, y: 71, d: 'M68 57 C 72 57, 71.5 71, 75.5 71', a: [68, 57], b: [75.5, 71] },
  { n: 'Our Solutions', ic: 'code', sub: ['CRM · Custom Development', 'AI · HRMS · Tally Customization'], x: 50, y: 91, d: 'M50 63.6 V 78.5', a: [50, 63.6], b: [50, 78.5], wide: true },
  { n: 'Spine HRMS', ic: 'people', sub: ['Payroll · Attendance', 'PF · ESI · TDS'], x: 12.5, y: 71, d: 'M32 57 C 28 57, 28.5 71, 24.5 71', a: [32, 57], b: [24.5, 71] },
  { n: 'Pucho AI', ic: 'ai', sub: ['Engagement · Leads', 'Automation'], x: 12.5, y: 33, d: 'M31 52 C 28 52, 28.5 33, 24.5 33', a: [31, 52], b: [24.5, 33] },
]

function ErpCore() {
  return (
    <div className="erpwrap">
      <div className="erp" aria-label="Seerweb, your implementation partner, connected to TallyPrime, TallyPrime Server, Tally Cloud, Spine HRMS and Pucho AI, and delivering CRM, custom development, AI, HRMS and Tally customization">
        <svg className="erp__svg" viewBox="0 0 100 104" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="50" cy="52" rx="29" ry="25" className="erp__orbit" />
          <ellipse cx="50" cy="52" rx="38" ry="34" className="erp__orbit erp__orbit--2" />
          <circle cx="24" cy="44" r="0.9" className="erp__fl erp__fl--c" />
          <circle cx="77" cy="42" r="0.8" className="erp__fl erp__fl--a" />
          <circle cx="27" cy="62" r="1.1" className="erp__fl erp__fl--c" />
          <circle cx="73" cy="64" r="0.6" className="erp__fl erp__fl--a" />
          {ERP_CARDS.map((c) => (
            <g key={c.n}>
              <path d={c.d} className="erp__wire" />
              <path d={c.d} className="erp__pulse" />
              <circle cx={c.a[0]} cy={c.a[1]} r="0.85" className="erp__dot" />
              <circle cx={c.b[0]} cy={c.b[1]} r="0.85" className="erp__dot" />
            </g>
          ))}
        </svg>
        <div className="erp__core" aria-hidden="true">
          <span className="erp__shadow" />
          <span className="erp__base-bot" />
          <span className="erp__base-side" />
          <span className="erp__base-top" />
          <span className="erp__top-bot" />
          <span className="erp__top-side" />
          <span className="erp__face">
            <img src={asset('seerweb-mark.webp')} alt="" />
            <span>
              <strong>SEERWEB</strong>
              <small>Implementation partner</small>
            </span>
          </span>
        </div>
        {ERP_CARDS.map((c) => (
          <article key={c.n} className={`erp__card ${c.wide ? 'erp__card--wide' : ''}`} style={{ left: `${c.x}%`, top: `${(c.y / 104) * 100}%` }}>
            <span className="erp__ic"><Icon d={c.ic} size={22} sw={1.7} /><i /></span>
            <h3>{c.n}</h3>
            <p>{c.sub.map((l) => <span key={l}>{l}</span>)}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__grid" aria-hidden="true" />
      <div className="wrap hero__in">
        <div className="hero__copy">
          <span className="eyebrow"><span className="dot" /> Authorised Tally Partner in Navi Mumbai</span>
          <h1>
            Technology that <span className="grad">connects</span> every part of your business.
          </h1>
          <p className="lead">
            Seerweb implements, integrates and supports TallyPrime, Spine HRMS and Pucho AI, so finance, people and
            operations run on one dependable foundation.
          </p>
          <div className="hero__ctas">
            <a href="/contact/" className="btn btn--primary btn--lg">Book a free consultation <Icon d="arrow" size={18} /></a>
            <a href="/solutions/" className="btn btn--ghost btn--lg">Explore solutions</a>
          </div>
          <ul className="hero__trust">
            <li><strong>5★</strong><span>Certified Tally Partner</span></li>
            <li><strong>15+</strong><span>Years of Tally expertise</span></li>
            <li><strong>5</strong><span>Partner platforms supported</span></li>
          </ul>
        </div>
        <ErpCore />
      </div>
    </section>
  )
}

/* ---------- sections ---------- */
function Clients() {
  return (
    <section className="clients">
      <div className="wrap">
        <p className="clients__title">Trusted by organisations across warehousing, manufacturing, distribution and education</p>
      </div>
      <div className="marquee" aria-label="Client logos">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee__set" aria-hidden={copy === 1}>
              {clients.map((c) => (
                <span key={c.name} className="clients__logo" title={c.name}>
                  <img src={c.src} alt={copy ? '' : c.name} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Head({ kicker, title, text, center }) {
  return (
    <div className={`head ${center ? 'head--center' : ''}`}>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function Solutions() {
  return (
    <section className="section" id="solutions">
      <div className="wrap">
        <Head kicker="Solutions" title="End-to-end business software, delivered by one team" text="We license, implement and support leading business software, configured for Indian compliance and the way your teams work." />
        <div className="cards">
          {solutions.map((s, i) => (
            <article key={s.title} className="card">
              <span className="card__icon"><Icon d={SOLUTION_ICONS[i]} /></span>
              <h3>{s.title}</h3>
              <p>{s.long}</p>
              <ul className="ticks">
                {s.points.map((p) => (
                  <li key={p}><Icon d="check" size={16} sw={2} /> {p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Platforms() {
  const names = Object.keys(platformInfo)
  const [active, setActive] = useState(names[0])
  const detail = PLATFORM_DETAIL
  return (
    <section className="section section--tint" id="platforms">
      <div className="wrap">
        <Head kicker="Platforms" title="Five platforms. One accountable partner." text="Every platform is licensed, configured and supported in-house, so you always know who to call." />
        <div className="plat">
          <div className="plat__tabs" role="tablist" aria-label="Platforms">
            {names.map((n) => (
              <button key={n} role="tab" aria-selected={active === n} className={active === n ? 'is-on' : ''} onClick={() => setActive(n)}>
                <span>{n}</span>
                <small>{platformInfo[n]}</small>
              </button>
            ))}
          </div>
          <div className="plat__panel" role="tabpanel">
            <span className="kicker">{active}</span>
            <h3>{platformInfo[active]}</h3>
            <ul className="ticks ticks--lg">
              {detail[active].map((d) => (
                <li key={d}><Icon d="check" size={18} sw={2} /> {d}</li>
              ))}
            </ul>
            <a href="/contact/" className="btn btn--primary">Ask about {active} <Icon d="arrow" size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section">
      <div className="wrap">
        <Head kicker="Our approach" title="A proven path from first conversation to everyday support" center />
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="steps__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="section section--dark" id="industries">
      <div className="wrap">
        <Head kicker="Industries" title="Configured for the way your sector works" text="Industry-specific setups for inventory, compliance and reporting." />
        <div className="inds">
          {industries.map(([t, d]) => (
            <div key={t} className="ind">
              <span className="ind__icon"><Icon d={IND_ICONS[t] || 'layers'} size={26} sw={1.5} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const values = [
    ['star', 'Certified expertise', 'An authorised 5-Star Certified Tally Partner with more than 15 years of hands-on Tally experience.'],
    ['layers', 'One integrated stack', 'ERP, HR and AI automation from a single partner, wired into one workflow.'],
    ['shield', 'Safe migrations', 'We back up, migrate and verify your data before your team switches over.'],
    ['support', 'Local, responsive support', 'Onsite across Navi Mumbai and Mumbai, and remote support wherever you are.'],
  ]
  return (
    <section className="section" id="about">
      <div className="wrap about">
        <div className="about__copy">
          <Head kicker="Why Seerweb" title="A technology partner that stays after go-live" text="Seerweb ERP Solution Pvt. Ltd. is an enterprise technology and ERP solutions partner based in Vashi, Navi Mumbai. We help growing businesses choose, implement and run the software that keeps them compliant and efficient." />
          <a href="/contact/" className="btn btn--ghost">Meet our consultants <Icon d="arrow" size={18} /></a>
        </div>
        <div className="values">
          {values.map(([ic, t, d]) => (
            <div key={t} className="value">
              <span className="card__icon"><Icon d={ic} /></span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section className="section section--tint" id="pricing">
      <div className="wrap">
        <Head kicker="TallyPrime editions" title="Genuine licences at partner pricing" text="Setup and support from a 5-Star certified team. Ask us for today's best price." center />
        <div className="prices">
          {editions.map((e) => (
            <article key={e.name} className={`price ${e.popular ? 'price--pop' : ''}`}>
              {e.popular && <span className="price__tag">Most popular</span>}
              <h3>{e.name}</h3>
              <p className="price__who">{e.who}</p>
              <p className="price__amt">{e.price}</p>
              <ul className="ticks">
                {e.features.map((f) => (
                  <li key={f}><Icon d="check" size={16} sw={2} /> {f}</li>
                ))}
              </ul>
              <a href="/contact/" className={`btn ${e.popular ? 'btn--primary' : 'btn--ghost'} btn--block`}>{e.cta}</a>
            </article>
          ))}
        </div>
        <p className="note">Upgrading from Tally ERP 9? We migrate your data safely and train your team on the new screens.</p>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <div className="wrap faq">
        <Head kicker="FAQ" title="Questions we're often asked" text="Can't find what you need? Call us and a consultant will help." />
        <div className="faq__list">
          {faqs.map(([q, a], i) => (
            <div key={q} className={`faq__item ${open === i ? 'is-open' : ''}`}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}
                <Icon d="plus" size={18} sw={2} />
              </button>
              <div className="faq__a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact__in">
        <div className="contact__copy">
          <span className="kicker kicker--light">Contact</span>
          <h2>Let's plan your next step.</h2>
          <p>Book a free consultation with a certified consultant, at our Vashi office or online, or start a 7-day TallyPrime trial.</p>
          <ul className="contact__list">
            <li><Icon d="phone" /> <span><a href={tel(PHONE)}>{PHONE}</a> · <a href={tel(PHONE_ALT)}>{PHONE_ALT}</a></span></li>
            <li><Icon d="mail" /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><Icon d="pin" /> <span>{ADDRESS}</span></li>
          </ul>
        </div>
        <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <h3>Request a call back</h3>
          <div className="form__row">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Company<input name="company" autoComplete="organization" /></label>
          </div>
          <div className="form__row">
            <label>Mobile number<input name="phone" type="tel" required autoComplete="tel" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" /></label>
          </div>
          <label>I'm interested in
            <select name="interest" defaultValue="TallyPrime">
              {['TallyPrime', 'TallyPrime Server', 'Tally Cloud', 'Spine HRMS', 'Pucho AI', 'Training & AMC'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <button className="btn btn--primary btn--block btn--lg" type="submit">{sent ? 'Thank you, preview only' : 'Request a call back'}</button>
          <p className="form__note">This preview does not send enquiries yet. Please call {PHONE} or email {EMAIL}.</p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <div className="footer__brand">
          <span className="footer__logo"><img src={asset('seerweb-logo.webp')} alt="Seerweb ERP Solution" /></span>
          <p>Enterprise technology and ERP solutions partner. Authorised 5-Star Certified Tally Partner.</p>
          <div className="footer__social">
            {SOCIAL.map(([n, href, glyph]) => (
              <a key={n} href={href} target="_blank" rel="noreferrer" aria-label={`Seerweb on ${n}`} title={n}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">{glyph}</svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Platforms</h4>
          {Object.keys(platformInfo).map((n) => <a key={n} href="/platforms/">{n}</a>)}
        </div>
        <div>
          <h4>Company</h4>
          {NAV.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
        </div>
        <div className="footer__contact">
          <h4>Get in touch</h4>
          <a href={tel(PHONE)}><Icon d="phone" size={16} /> {PHONE}</a>
          <a href={tel(PHONE_ALT)}><Icon d="phone" size={16} /> {PHONE_ALT}</a>
          <a href={`mailto:${EMAIL}`}><Icon d="mail" size={16} /> {EMAIL}</a>
          <span><Icon d="pin" size={16} /> {ADDRESS}</span>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>© 2026 Seerweb ERP Solution Pvt. Ltd. All rights reserved. TallyPrime and related names are trademarks of Tally Solutions Pvt. Ltd.; Spine HRMS and Pucho AI belong to their respective owners. Seerweb is an authorised partner.</span>
        <span><Icon d="globe" size={14} /> Vashi, Navi Mumbai · India</span>
      </div>
    </footer>
  )
}


/* ---------- shared page pieces ---------- */
function PageHero({ crumb, kicker, title, text }) {
  return (
    <section className="phero">
      <div className="hero__grid" aria-hidden="true" />
      <div className="wrap phero__in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  )
}

function CtaBand({ title = 'Ready to talk to a certified Tally expert?', text = 'Book a free consultation at our Vashi office or online. We will call you back with the best price and a clear plan.' }) {
  return (
    <section className="ctaband">
      <div className="wrap ctaband__in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="ctaband__btns">
          <a href="/contact/" className="btn btn--white btn--lg">Request a call back <Icon d="arrow" size={18} /></a>
          <a href={tel(PHONE)} className="btn btn--outline-w btn--lg"><Icon d="phone" size={18} /> {PHONE}</a>
        </div>
      </div>
    </section>
  )
}

/* ---------- home-only teasers ---------- */
function SolutionsTeaser() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="head-row">
          <Head kicker="What we do" title="End-to-end business software, delivered by one team" />
          <a href="/solutions/" className="btn btn--ghost">All solutions <Icon d="arrow" size={18} /></a>
        </div>
        <div className="cards cards--compact">
          {solutions.map((s, i) => (
            <a key={s.title} href="/solutions/" className="card card--link">
              <span className="card__icon"><Icon d={SOLUTION_ICONS[i]} /></span>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <span className="card__more">Learn more <Icon d="arrow" size={16} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyStrip() {
  const items = [
    ['star', '5-Star certified', 'Authorised Tally Partner'],
    ['shield', 'Safe migrations', 'Backed up and verified'],
    ['layers', 'One integrated stack', 'ERP, HR and AI together'],
    ['support', 'Onsite & remote', 'Navi Mumbai and Mumbai'],
  ]
  return (
    <section className="why">
      <div className="wrap why__in">
        {items.map(([ic, t, d]) => (
          <div key={t} className="why__item">
            <span className="card__icon"><Icon d={ic} /></span>
            <div>
              <strong>{t}</strong>
              <span>{d}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- platforms page: every platform in full ---------- */
function PlatformRows() {
  return (
    <section className="section">
      <div className="wrap prows">
        {Object.entries(platformInfo).map(([n, d], i) => (
          <article key={n} className={`prow ${i % 2 ? 'prow--flip' : ''}`}>
            <div className="prow__art" aria-hidden="true">
              <span className="prow__icon"><Icon d={PLATFORM_ICONS[n]} size={40} sw={1.4} /></span>
              <span className="prow__n">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="prow__copy">
              <span className="kicker">Platform {String(i + 1).padStart(2, '0')}</span>
              <h2>{n}</h2>
              <p className="prow__lead">{d}</p>
              <ul className="ticks ticks--lg">
                {PLATFORM_DETAIL[n].map((x) => (
                  <li key={x}><Icon d="check" size={18} sw={2} /> {x}</li>
                ))}
              </ul>
              <a href="/contact/" className="btn btn--primary">Ask about {n} <Icon d="arrow" size={18} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Migration() {
  return (
    <section className="section section--tint">
      <div className="wrap migr">
        <div>
          <span className="kicker">Upgrade</span>
          <h2>Move from Tally ERP 9 to TallyPrime without losing a single entry.</h2>
        </div>
        <div>
          <p>We back up, migrate and verify your data, then train your team on the new screens, so day-to-day work carries on without disruption.</p>
          <ul className="ticks ticks--lg">
            <li><Icon d="check" size={18} sw={2} /> Full backup before anything changes</li>
            <li><Icon d="check" size={18} sw={2} /> Data migrated and verified by certified consultants</li>
            <li><Icon d="check" size={18} sw={2} /> Hands-on training for your team</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function IndustryHelp() {
  const pts = [
    ['shield', 'Compliance built in', 'GST, e-invoicing, e-way bills and statutory payroll configured for your business.'],
    ['layers', 'Inventory that fits', 'Batches, godowns, BOMs and pricing set up the way your sector moves stock.'],
    ['erp', 'Reports that matter', 'MIS and custom reports so owners and managers see the numbers they need.'],
  ]
  return (
    <section className="section">
      <div className="wrap">
        <Head kicker="How we help" title="The same partner, tuned to your sector" center />
        <div className="cards">
          {pts.map(([ic, t, d]) => (
            <article key={t} className="card">
              <span className="card__icon"><Icon d={ic} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- pages ---------- */
const PAGES = {
  '/': {
    title: 'Seerweb ERP Solution · 5-Star Certified Tally Partner, Navi Mumbai',
    body: () => (
      <>
        <Hero />
        <WhyStrip />
        <Clients />
        <SolutionsTeaser />
        <Platforms />
        <Approach />
        <Industries />
        <CtaBand />
      </>
    ),
  },
  '/solutions': {
    title: 'Solutions · Seerweb',
    body: () => (
      <>
        <PageHero crumb="Solutions" kicker="Solutions" title="Tally Business Solutions & Services" text="Business software implemented and supported end to end. From your first TallyPrime licence to HR, cloud and AI automation, one certified team sets it up, connects it and keeps it running." />
        <Solutions />
        <Migration />
        <Approach />
        <CtaBand />
      </>
    ),
  },
  '/platforms': {
    title: 'Platforms · Seerweb',
    body: () => (
      <>
        <PageHero crumb="Platforms" kicker="Platforms" title="TallyPrime Software & Business Platforms" text="Five platforms, one accountable partner: TallyPrime, TallyPrime Server, Tally Cloud, Spine HRMS and Pucho AI, licensed, configured and supported in-house." />
        <PlatformRows />
        <CtaBand title="Not sure which platform fits?" text="Tell us how your business runs and a consultant will recommend the right combination." />
      </>
    ),
  },
  '/industries': {
    title: 'Industries · Seerweb',
    body: () => (
      <>
        <PageHero crumb="Industries" kicker="Industries" title="Tally Solutions for Different Industries" text="Manufacturing, retail, pharma, FMCG and distribution, services and education: each set up for its own inventory, compliance and reporting." />
        <Industries />
        <IndustryHelp />
        <Clients />
        <CtaBand />
      </>
    ),
  },
  '/pricing': {
    title: 'Pricing · Seerweb',
    body: () => (
      <>
        <PageHero crumb="Pricing" kicker="TallyPrime editions" title="TallyPrime Pricing & Plans" text="Choose the edition that fits your team. We'll call back with today's best price, setup and training included." />
        <Pricing />
        <Faq />
        <CtaBand />
      </>
    ),
  },
  '/about': {
    title: 'About · Seerweb',
    body: () => (
      <>
        <PageHero crumb="About" kicker="About Seerweb" title="Enterprise technology, delivered by people you know" text="Seerweb ERP Solution Pvt. Ltd. is an enterprise technology and ERP solutions partner based in Vashi, Navi Mumbai." />
        <About />
        <Approach />
        <Clients />
        <CtaBand />
      </>
    ),
  },
  '/contact': {
    title: 'Contact · Seerweb',
    body: () => (
      <>
        <PageHero crumb="Contact" kicker="Contact" title="Get in touch with Seerweb" text="Call, email or visit our Vashi office, or leave your details and a certified consultant will call you back." />
        <Contact />
        <Faq />
      </>
    ),
  },
}

export default function App({ initialPath = '/' }) {
  const route = useRoute(initialPath)
  const key = PAGES[route] ? route : '/'
  const page = PAGES[key]
  useEffect(() => {
    const seo = SEO[key]
    document.title = seo.title
    const set = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val)
    const url = `https://seerweb.in${hrefOf(key)}`
    set('meta[name="description"]', 'content', seo.description)
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:title"]', 'content', seo.title)
    set('meta[property="og:description"]', 'content', seo.description)
    set('meta[property="og:url"]', 'content', url)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    document.querySelectorAll('main .section .wrap > *, main .clients .wrap').forEach((el) => { el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [key])
  return (
    <>
      <Header route={key} />
      <main key={key}>{page.body()}</main>
      <Footer />
    </>
  )
}
