// Build step: writes one HTML file per page with its own title, description, canonical and social tags,
// the page content already in the HTML, redirect pages for the old WordPress addresses, a sitemap and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { SEO, SITE, urlFor, REDIRECTS, BLOG_PATHS } = await import(pathToFileURL(path.resolve('src/seo.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const org = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE}/#business`,
  name: 'Seerweb Solutions Pvt Ltd',
  alternateName: 'Seerweb ERP Solution Pvt. Ltd.',
  description: 'Authorised 5-Star Certified Tally Partner in Navi Mumbai: TallyPrime licensing, implementation, customization, integration, training and support.',
  url: `${SITE}/`,
  logo: `${SITE}/seerweb-logo.webp`,
  image: `${SITE}/og-image.png`,
  telephone: '+91-22-62466246',
  email: 'sales@visionsol.in',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office No. 1902, G Square Business Park, Sector 30A',
    addressLocality: 'Vashi, Navi Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400703',
    addressCountry: 'IN',
  },
  areaServed: ['Navi Mumbai', 'Mumbai', 'India'],
  sameAs: [
    'https://www.facebook.com/SeerwebERPSolutions/',
    'https://www.instagram.com/seerweb_',
    'https://www.youtube.com/channel/UCc87Rt4RHD4As-WxWF66RDw',
    'https://www.linkedin.com/company/vision-solutions-tally',
    'https://x.com/VisionSolTally',
  ],
}
const crumbs = (route, name) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE}${urlFor(route)}` },
  ],
})
const names = { '/solutions': 'Solutions', '/platforms': 'Platforms', '/industries': 'Industries', '/pricing': 'Pricing', '/about': 'About', '/contact': 'Contact' }

function page(route) {
  const seo = SEO[route]
  const url = `${SITE}${urlFor(route)}`
  const ld = [org, ...(route === '/' ? [] : [crumbs(route, names[route])])]
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(seo.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(seo.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(seo.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace('<!--jsonld-->', ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n    '))
    .replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`)
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}
for (const route of Object.keys(SEO)) page(route)

// Old addresses: a tiny page that sends visitors (and Google) to the new page at once.
const redirect = (from, to) => {
  const target = `${SITE}${to}`
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved | Seerweb Solutions</title>
<link rel="canonical" href="${target}"><meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head>
<body><p>This page has moved to <a href="${to}">${target}</a>.</p></body></html>`
  const file = path.join(dist, from.replace(/^\/|\/$/g, ''), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}
for (const [from, to] of Object.entries(REDIRECTS)) redirect(from, to)
for (const from of BLOG_PATHS) redirect(from, '/')

// 404: same site look, not indexed, with the home page content as a fallback.
fs.writeFileSync(path.join(dist, '404.html'), template
  .replace(/<title>[^<]*<\/title>/, '<title>Page not found | Seerweb Solutions</title>')
  .replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, follow" />')
  .replace('<!--jsonld-->', ''))

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(SEO).map((r) => `  <url><loc>${SITE}${urlFor(r)}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${Object.keys(SEO).length} pages, ${Object.keys(REDIRECTS).length + BLOG_PATHS.length} redirects`)
