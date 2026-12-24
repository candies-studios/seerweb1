// Site copy and data, taken from seerweb.in.

// Public files are resolved against Vite's base, so the site also works from a sub-folder.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const clients = [
  ['Central Warehousing Corporation', 'central-warehousing'],
  ['Durian Decorative Laminates', 'durian-laminates'],
  ['CitiFone Deals', 'citifone-deals'],
  ['Simco Paints', 'simco-paints'],
  ['R. N. Podar School', 'rn-podar-school'],
  ['Microline', 'microline'],
  ['Hiranandani Foundation School', 'hiranandani-foundation-school'],
  ['Trimax IT Infrastructure & Services', 'trimax-it'],
  ['Kohinoor College of Hotel & Tourism Management Studies', 'kohinoor-college'],
  ['KGR Enterprises', 'kgr-enterprises'],
].map(([name, file]) => ({ name, src: asset(`clients/${file}.webp`) }))

export const solutions = [
  {
    title: 'ERP implementation',
    short: 'TallyPrime set up right, first time.',
    tag: 'ERP',
    long: 'Licensing, company setup, data migration from Tally ERP 9 and GST configuration, delivered by certified consultants.',
    points: ['Silver, Gold and Server editions', 'Migration from Tally ERP 9', 'GST and e-invoicing configured'],
  },
  {
    title: 'Customisation & integration',
    short: 'Tailored reports, workflows and connectors.',
    tag: 'CUSTOMISATION',
    long: 'Custom features, reports and automation, plus integration with your existing accounting, inventory and operational systems.',
    points: ['Custom reports and invoice formats', 'Voucher approval and audit trail add-ons', 'Integration with existing systems'],
  },
  {
    title: 'Cloud & data sync',
    short: 'Your books, from anywhere.',
    tag: 'CLOUD',
    long: 'Tally Cloud, Tally Virtual User licences and data synchronisation keep every branch and remote user on the same books.',
    points: ['Tally Cloud hosting', 'TVU licences for remote users', 'Multi-branch data synchronisation'],
  },
  {
    title: 'HR & payroll with Spine',
    short: 'Payroll and compliance, automated.',
    tag: 'HR & PAYROLL',
    long: 'We resell and implement Spine HRMS for payroll, attendance, leave and statutory compliance.',
    points: ['Payroll and attendance tracking', 'Leave management', 'PF, ESI and TDS compliance'],
  },
  {
    title: 'AI workflow automation',
    short: 'Pucho AI for engagement and approvals.',
    tag: 'AI AUTOMATION',
    long: 'Automate customer communication and internal processes with Pucho AI, from first enquiry to lead follow-up and approvals.',
    points: ['AI customer engagement', 'Lead capture and follow-up', 'Automated approvals and tasks'],
  },
  {
    title: 'Training, AMC & support',
    short: 'Onsite and remote, whenever needed.',
    tag: 'SUPPORT',
    long: 'Comprehensive training programmes for your team and annual maintenance contracts with onsite and remote support.',
    points: ['Team training programmes', 'AMC plans', 'Onsite and remote support'],
  },
]

export const platformInfo = {
  TallyPrime: 'Accounting, GST, inventory and payroll. Silver and Gold editions.',
  'TallyPrime Server': 'Secure, high-concurrency multi-user access at scale.',
  'Spine HRMS': 'Payroll, attendance, leave and PF/ESI/TDS compliance.',
  'Pucho AI': 'AI customer engagement, lead follow-up and automated approvals.',
  'Tally Cloud': 'Cloud access and Tally Virtual User licences for remote teams.',
}

export const steps = [
  ['Discover', 'Map your processes, compliance needs and growth plans.'],
  ['Implement', 'Licensing, setup, data migration and configuration.'],
  ['Integrate', 'Connect ERP, HR and automation into one workflow.'],
  ['Support & scale', 'Training, AMC and onsite or remote support.'],
]

export const industries = [
  ['Manufacturing', 'BOM, job work, batch tracking and costing.'],
  ['Retail', 'Fast billing, multi-store stock and pricing.'],
  ['Pharma', 'Batch, expiry and regulatory-ready records.'],
  ['FMCG & Distribution', 'Schemes, channels and fast-moving inventory.'],
  ['Services', 'Projects, billing and receivables.'],
  ['Education', 'Fees, payroll and multi-campus accounts.'],
]

export const faqs = [
  ['What services does Seerweb offer?', 'ERP and IT solutions including Tally ERP 9 and TallyPrime implementation, customisation, integration, support and training, plus business process automation, enterprise software solutions and industry-specific IT services.'],
  ['Can you customise Tally ERP 9 and TallyPrime for my business?', 'Yes. We build custom Tally solutions with tailored features, reports and automation to meet the specific needs of your industry and business.'],
  ['Do you provide training for Tally users?', 'Yes. Our comprehensive training programmes help teams fully use Tally ERP 9 and TallyPrime, ensuring smooth adoption and efficiency.'],
  ['How do you help with ERP integration?', 'We integrate your ERP with your existing systems, whether accounting, inventory or other operations, to create one unified workflow that enhances productivity.'],
  ['Which industries do you serve?', 'Manufacturing, Retail, Pharma, FMCG and Service sectors, among others.'],
  ['Where can I find a reliable Tally partner in Navi Mumbai?', 'Seerweb is an authorised 5-Star Certified Tally Partner in Vashi, Navi Mumbai, offering implementation, customisation and support for businesses across industries.'],
]

export const editions = [
  {
    name: 'TallyPrime Silver',
    who: 'For a single user',
    price: 'Partner pricing',
    features: ['Accounting, GST and inventory', 'Installation and company setup', 'Basic training included'],
    cta: 'Get best price',
  },
  {
    name: 'TallyPrime Gold',
    who: 'For growing teams on a LAN',
    price: 'Partner pricing',
    popular: true,
    features: ['Everything in Silver', 'Unlimited users on your network', 'Data migration from Tally ERP 9', 'Team training'],
    cta: 'Get best price',
  },
  {
    name: 'Server & Cloud',
    who: 'For multi-branch operations',
    price: 'Tailored quote',
    features: ['TallyPrime Server', 'Tally Cloud and TVU licences', 'Custom add-ons and integration', 'AMC with onsite support'],
    cta: 'Talk to sales',
  },
]
