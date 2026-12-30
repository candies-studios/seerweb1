// On-page SEO: one entry per page. Titles/descriptions for pricing, industries, platforms and solutions come
// from the "New page's" sheet; home, about and contact keep the old site's wording (Old website data sheet).
export const SITE = 'https://seerweb.in'

export const SEO = {
  '/': {
    title: 'Seerweb Solutions - Tally Partner in Navi Mumbai',
    description: 'Seerweb Solutions – Authorized Tally partner in Navi Mumbai offering TallyPrime implementation, customization, integration and support.',
    keyword: 'Tally Partner in Navi Mumbai',
  },
  '/solutions': {
    title: 'Tally Business Solutions & Services | Seerweb',
    description: "Discover Tally business solutions for accounting, GST compliance, inventory and payroll management. Simplify business operations with Seerweb's expert support.",
    keyword: 'Tally Business Solutions',
  },
  '/platforms': {
    title: 'TallyPrime Software & Business Solutions | Seerweb',
    description: 'Explore TallyPrime software solutions for accounting, GST, inventory and business management. Get expert Tally implementation and support from Seerweb.',
    keyword: 'TallyPrime Software',
  },
  '/industries': {
    title: 'Tally Solutions for Different Industries | Seerweb',
    description: 'Discover industry-specific Tally solutions for retail, manufacturing, trading and service businesses. Simplify accounting, inventory and business management with Seerweb.',
    keyword: 'Tally Solutions for Different Industries',
  },
  '/pricing': {
    title: 'TallyPrime Pricing & Plans | Seerweb Solutions',
    description: 'Explore TallyPrime pricing, software plans and licensing options. Find the right Tally solution for your business with expert support from Seerweb Solutions.',
    keyword: 'TallyPrime Pricing',
  },
  '/about': {
    title: 'About Us - Seerweb Solutions Pvt Ltd',
    description: 'Learn about Seerweb Solutions Pvt Ltd, a trusted Tally partner delivering ERP, cloud, compliance, and business automation solutions across India.',
    keyword: 'Tally partner',
  },
  '/contact': {
    title: 'Contact Us - Seerweb Solutions Pvt Ltd',
    description: 'Connect with Seerweb Solutions for Tally, ERP, cloud, and compliance solutions tailored to your business needs.',
    keyword: 'Contact Tally partner',
  },
}

// Page URL as it is published: /pricing/ (with a trailing slash, matching the folder GitHub Pages serves).
export const urlFor = (route) => (route === '/' ? '/' : `${route}/`)

// Old WordPress addresses -> the closest new page. Each gets a small redirect page at build time.
export const REDIRECTS = {
  '/about-us/': '/about/',
  '/services-2/': '/solutions/',
  '/contact-us/': '/contact/',
  '/tally-prime/': '/platforms/',
  '/download-7-1/': '/platforms/',
  '/tally-software-services/': '/platforms/',
  '/tally-virtual-user-tvu-license/': '/platforms/',
  '/tally-server-9/': '/platforms/',
  '/spine/': '/platforms/',
  '/pucho-ai/': '/platforms/',
  '/tally-cloud/': '/platforms/',
  '/tally-data-synchronization/': '/platforms/',
  '/tally-prime-features/': '/platforms/',
  '/tally-amc/': '/solutions/',
  '/tally-support-onsite-remote/': '/solutions/',
  '/training-and-implementations/': '/solutions/',
  '/addons/': '/solutions/',
}
// Blog index, blog pages and the 50+ articles: no blog on the new site yet, so they go to the home page.
export const BLOG_PATHS = [
  '/blog/', '/blog/page/2/', '/blog/page/3/', '/blog/page/4/', '/blog/page/5/', '/blog/page/6/',
  '/find-anything-faster-with-tallyprime-smartfind/', '/tvu-vs-single-user-license/', '/gst-2-0/', '/top-10-tally-add-ons/',
  '/types-of-vouchers-in-tally-prime/', '/tally-screen-components/', '/tallyprime-features/', '/day-book-in-tally/',
  '/tally-amc-vs-one-time-purchase/', '/tally-drive-cloud-backup/', '/tds-tcs-changes/', '/tallyprime-7-1-improve-gst-banking-automation/',
  '/financial-audit-using-tally/', '/top-financial-reports/', '/manage-tds-in-tallyprime/', '/file-gst-returns-in-tallyprime/',
  '/tally-backup-mistakes/', '/tally-mistakes-fix-before-financial-year-end/', '/gst-reconciliation-in-tally/',
  '/close-financial-year-in-tallyprime/', '/digital-signature-in-tally-prime/', '/tally-shortcut-keys/', '/tally-erp-9-complete-guide/',
  '/primary-groups-in-tally/', '/bharat-connect-for-business-transforming-b2b-payments-in-india/',
  '/gst-rate-changes-2025-explained-tallyprime-update-guide/', '/hsn-filing-rule-change-in-gstr-1-2025-ultimate-guide/',
  '/common-mistakes-to-avoid-when-using-tally-for-year-end-closing/', '/what-is-audit-trail-in-tally-and-why-is-it-important/',
  '/year-end-challenges-and-how-tally-addresses-them/', '/tally-customization-what-it-is-and-why-your-business-needs-it/',
  '/how-tally-helps-you-stay-gst-compliant-for-financial-year-end/', '/tally-erp-vs-tally-prime-which-is-better-for-2025/',
  '/tallyprime-5-1-everything-you-need-to-know/', '/how-cloud-based-erp-solutions-can-transform-your-business-operations/',
  '/how-erp-solutions-can-transform-your-small-business/', '/how-seerwebs-erp-solutions-boost-business-efficiency-and-productivity/',
  '/enhance-efficiency-with-tally-primes-document-management-system/', '/how-tallyprime-5-0-revolutionizes-gst-compliance-for-indian-businesses/',
  '/automated-tds-with-tallyprime-5-0-everything-you-need-to-know/', '/tallyprime5-0-powerful-features-effortless-compliance/',
  '/top-strategies-to-safeguard-cloud-assets/', '/itr-2024-filing-penalties-for-missing-the-july-31-deadline/',
  '/tally-primes-security-features-protect-your-business-data/', '/top-tally-prime-features/',
  '/harnessing-the-power-of-tally-prime-for-financial-reporting-and-analysis/',
  '/streamlining-multi-location-operations-a-guide-to-tally-data-synchronization/',
  '/mastering-financial-management-tally-server-9-for-enterprise-class-solutions/',
  '/understanding-gst-registration-a-guide-for-small-businesses/', '/leveraging-tally-prime-to-navigate-the-msme-act-a-comprehensive-guide/',
  '/tally-erp9-vs-prime/', '/privacy-policy/',
]
