/**
 * ─────────────────────────────────────────────────────────────────
 *  projects.js — Central project data store
 *
 *  Each project has:
 *   slug        → URL key, e.g. /project/meridian-coffee
 *   discipline  → 'graphic' | 'web' | 'ux'  (used for back-link)
 *                  'ux'      = UX & Web Design section
 *                  'web'     = Web Development section
 *                  'graphic' = Graphic Design & Illustrations section
 *   label       → small monospace label (category / year)
 *   title       → project name
 *   meta        → short descriptor line
 *   tags        → skill/tool tags array
 *   summary     → 1–2 sentence teaser shown on the work list page
 *   year        → string year for display
 *   role        → your specific role on the project
 *   client      → client/company name (or "Personal Project")
 *   duration    → e.g. "3 months"
 *   overview    → longer intro paragraph for the detail page
 *   challenge   → problem statement
 *   approach    → your process / how you tackled it
 *   solution    → what you built / designed
 *   outcome     → result / impact / metrics
 *   sections    → array of additional content blocks (type, content)
 *   images      → array of { src, alt, caption } — use placeholder strings
 *                  until you have real assets; src can be a URL or /images/…
 *   links       → array of { label, href }
 *   accentColor → hex used for the placeholder image backgrounds
 * ─────────────────────────────────────────────────────────────────
 */

// ─── UX & WEB DESIGN ─────────────────────────────────────────────
export const uxProjects = [
  {
    slug:       'iot-smart-home',
    discipline: 'ux',
    label:      'CASE STUDY / 2026',
    title:      'IoT Smart Home Applications + Devices',
    meta:       'UX Design · Mobile · Embedded Systems · Cloud',
    tags:       ['Figma', 'Azure', 'Prototyping', 'React Native', 'User Research'],
    summary:    'UX design across a connected suite of luxury smart water devices, spanning a consumer mobile app, embedded display interfaces, and cloud-connected controls. Launched at KBIS 2024 and recognized with an industry award.',
    year:       '2026',
    role:       'UX Designer',
    client:     'Luxury Consumer Products Brand',
    duration:   'Multi-year engagement',
    accentColor: '#10240e',
    storyTitles: ['The Problem', 'My Role', 'The Solution', 'The Outcome'],
    overview:
      'A global leader in luxury kitchen and bath fixtures wanted to unify their smart water product line under a single, seamless experience. Homeowners were managing faucets, showers, and sensors through fragmented controls and a setup process that frustrated non-technical users. The ask was to make everything feel connected, intuitive, and worthy of a luxury product. What started as a single mobile app grew into a multi-year collaboration spanning mobile, embedded display, and cloud-connected surfaces. <em>Specific UI and client details are omitted per NDA.</em>',
    challenge:
      'Managing multiple smart water devices meant juggling multiple apps and a setup flow that was never designed for mainstream homeowners. The original configuration experience was complex enough to alienate the very users it was meant to delight. As the product line expanded, design decisions made early in the process started showing their seams, and new vendors introduced additional coordination risk that threatened the launch timeline.',
    approach:
      'The setup flow was the first priority because it is the first thing every new user encounters and the most common point of failure. I mapped the existing experience across device types, identified where the app and physical device interfaces fell out of sync, and worked outward from there. As the scope expanded, I contributed to embedded display design using the same interaction principles established in the mobile app, ensuring that the experience felt continuous regardless of which surface the user was on.',
    solution:
      'We redesigned the setup and onboarding flow to be simple enough for non-technical users, with voice-enabled access and a configuration path that significantly reduced friction. The mobile app was extended to control the full product suite under a unified interface. Embedded display work included a redesigned LCD interface with pressure-sensitive touchscreen features, Bluetooth integration, and secure over-the-air update support. Cloud connectivity via Azure tied it all together, enabling multiple daily releases and real-time device management.',
    outcome:
      'The luxury smart shower debuted at KBIS 2024 and won an industry award for innovation and user experience. The client reduced their dependency on multiple vendors, launched on time, and established a long-term partnership with the team. The experience reinforced how much continuity of design thinking matters when a product spans screen, hardware, and cloud — every surface is part of the same conversation with the user.',
    images: [
      { src: '/images/smart-water-02.jpg',  alt: 'Luxury smart shower system',                   caption: 'Smart Water — luxury connected faucets and shower devices' },
      { src: '/images/smart-water-03.webp', alt: 'Smart shower device detail',                    caption: 'Device detail — physical hardware paired with app controls', cols: 6 },
      { src: '/images/smart-water-1.svg',   alt: 'Smart water app interface illustration',        caption: 'App concept — device controls and setup flow' },
      { src: '/images/smart-water-04.webp', alt: 'Smart water embedded display interface',        caption: 'Embedded display — LCD interface redesign with OTA update support' },
    ],
    links: [
      { label: 'Read on SEP.com', href: 'https://sep.com/case-studies/luxury-smart-shower/' },
    ],
  },
  {
    slug:       'financial-forecasting-software',
    featured:   true,
    discipline: 'ux',
    label:      'CASE STUDY / 2025',
    title:      'Financial Forecasting Software',
    meta:       'UX Design · Product Strategy · Enterprise Software',
    tags:       ['Figma', 'Miro', 'TypeScript', 'HTML/CSS', 'React', 'Azure'],
    summary:    'Replaced a decade-old Excel-based forecasting tool with a modern web application for a pharmaceutical corporation. What once took a full day now takes under 30 minutes, and the user base grew from 20 to over 80. Specific UI and client data are omitted per NDA.',
    year:       '2025',
    role:       'UX Designer',
    client:     'Pharmaceutical Corporation',
    duration:   '2+ years',
    accentColor: '#10220c',
    storyTitles: ['The Problem', 'My Responsibilities', 'The Solution', 'The Outcome'],
    overview:
      'A pharmaceutical corporation\'s financial planning process was fragmented across a decade-old Excel-based tool. Data collection and entry were largely manual, version control lived in a shared drive, and accidental overwrites were a recurring problem. The goal was to replace that system with a modern web application that streamlined workflows, reduced human error, and gave teams a single reliable source of truth. <em>Specific UI and client data are omitted per NDA.</em>',
    challenge:
      'The fragmented, file-based workflow made collaboration risky and slow. Users spent excessive time on manual data entry, and the absence of real version control meant work was routinely lost to accidental overwrites. Early discovery sessions surfaced these as the highest-priority pain points blocking productivity and data integrity.',
    approach:
      'As one of two UX designers on a large cross-functional team, I focused on translating ambiguous requirements into clear, testable designs. We started with user interviews to map existing workflows and identify where the legacy process broke down. Those insights directly shaped the MVP scope. Visual prototypes became a key alignment tool early on, building stakeholder confidence and keeping development on track. From there, I maintained the design backlog, created Figma designs and prototypes as the engineering source of truth, and worked closely with developers during implementation, iterating across disciplines to close gaps between design intent and shipped behavior.',
    solution:
      'The replacement application reduced a full-day process to under 30 minutes, eliminated the risk of conflicting file versions, and delivered richer analytical insight than the legacy tool could support. The improvement in speed and reliability gave users more time to act on findings rather than manage data. The tool\'s success drove organic adoption across the organization, growing the active user base from roughly 20 to over 80.',
    outcome:
      'Development continued well beyond the original scope as the client\'s confidence in the tool grew. The project established a strong foundation of trust and an ongoing partnership. The experience reinforced two things I carry into every engagement: taking time to understand domain context, even an unfamiliar one, is what makes meaningful contribution possible, and keeping knowledge accessible across disciplines keeps the work moving and makes the product better.',
    images: [
      { src: '/images/pharama-caseStudy.png', alt: 'Financial forecasting software case study', caption: 'Financial Forecasting Software — pharmaceutical corporation' },
    ],
    links: [],
  },
  {
    slug:       'vet-rebates-app',
    discipline: 'ux',
    label:      'CASE STUDY / 2024',
    title:      'Veterinary Rebates App',
    meta:       'UX Design · Discovery · Product Strategy',
    tags:       ['Figma', 'Miro', 'React', 'Azure', 'Story Mapping', 'User Research'],
    summary:    'Turned a consultant\'s strategy slides into a practical, leadership-approved roadmap for a global animal health company\'s vet rebates tool.',
    year:       '2024',
    role:       'UX Lead',
    client:     'Global Animal Health Company',
    duration:   'Discovery Phase',
    accentColor: '#182e12',
    overview:
      'Veterinarians were promised a new tool to make rebates easier — but what they got was a stack of strategy slides. Our client, a global animal health company equipping clinics worldwide, needed more than ideas; they needed a path to build something real.',
    challenge:
      'A consulting partner had delivered a strategy filled with promising ideas but no real plan for execution. Timelines and feasibility were left unclear, and veterinarians were waiting for solutions that would simplify rebates. The gap between vision and delivery threatened to stall the entire initiative.',
    approach:
      'SEP stepped in to bridge strategy and execution. We started with discovery — testing assumptions, conducting user interviews, and aligning the backlog with business priorities. Prototypes and story mapping revealed where the consultant\'s plan clashed with real-world constraints, allowing us to reorder work around what was actually feasible.',
    solution:
      'By reframing the backlog, we focused first on high-priority items that would deliver quick value to veterinarians. Detailed forecasts gave leadership a clear picture of cost, timing, and scope. What began as polished slides became a structured, practical roadmap grounded in user needs and business realities.',
    outcome:
      'Leadership approved the roadmap, unlocking the next phase of development. Pain points were uncovered early through discovery, preventing costly rework. Veterinarians stand to gain a tool that meaningfully reduces rebate management friction.',
    images: [
      { src: '/images/animalHealth.png', alt: 'Veterinary rebates app case study hero', caption: 'Vet Rebates App — turning strategy into execution' },
      { src: '/images/vet-rebates-02.jpg',    alt: 'Discovery and research phase',             caption: 'Discovery phase — aligning assumptions with reality' },
      { src: '/images/vet-rebates-03.png',    alt: 'Prototype and roadmap outputs',            caption: 'From story mapping to a structured product roadmap' },
      { src: '/images/vet-rebates-app.svg',   alt: 'Vet rebates app UI',                       caption: 'App concept — rebate tracking interface' },
    ],
    links: [
      { label: 'Read on SEP.com', href: 'https://sep.com/case-studies/veterinary-rebates-app/' },
    ],
  },
  {
    slug:       'coming-soon',
    comingSoon: true,
    discipline: 'ux',
    label:      'LOADING... / ????',
    title:      'Something Good Is Brewing',
    meta:       'Case study still in the oven',
    tags:       ['Patience', 'Good Things', 'Worth the Wait'],
    summary:    'Not every project can be shown yet. This one is still cooking — check back soon.',
    year:       '????',
    role:       'TBD',
    client:     'TBD',
    duration:   'When it\'s ready',
    accentColor: '#111f0e',
    overview:   'This case study is still in progress or under NDA. Check back when the stars align.',
    challenge:  'Patience.',
    approach:   'More patience.',
    solution:   'It\'s coming.',
    outcome:    'Stay tuned.',
    images:     [],
    links:      [],
  },
]

// ─── WEB DEVELOPMENT ─────────────────────────────────────────────
export const webProjects = [
  {
    slug:       'forerunners-consulting',
    featured:   true,
    discipline: 'web',
    label:      'WEB + BRAND / 2022',
    title:      'Forerunners Consulting',
    meta:       'Web Design · Brand Identity · Content Strategy',
    tags:       ['WordPress', 'Elementor', 'Figma', 'SEO', 'HubSpot'],
    summary:    'Multi-year freelance engagement building the full web presence and brand system for a supply chain consulting firm. Starting from a single logo and growing it into a complete identity, site, and suite of marketing materials.',
    year:       '2022',
    role:       'Freelance Designer & Developer',
    client:     'Forerunners Consulting',
    duration:   'Multi-year engagement',
    accentColor: '#162614',
    overview:
      'Forerunners Consulting is a supply chain strategy firm working with logistics companies and regulated industries across the country. They came to me with a logo, deep domain expertise, and a need to look and sound like the firm they already were. What followed was a multi-year freelance relationship covering brand development, marketing content, and a full website build. Working closely with the founder meant no detail was too small, and I mean that as a compliment. He knew his industry well enough to care which freight trucks and cargo freighters showed up in the marketing material.',
    challenge:
      'The founding team had years of supply chain experience and a growing client roster, but no visual identity beyond a logo mark. Lacking a clear way to articulate their value to buyers, the brand needed materials to project strategic confidence and a site was needed to be something the team could maintain long-term without relying on a developer for every update.',
    approach:
      'Starting from the existing logo, I built outward: color system, typography, content hierarchy, and page structure. The principals were closely involved throughout, providing regular feedback and direction at every stage. They brought the content knowledge. I translated it into branded templates for presentations, documents, and reports, then got it all live on the site.',
    solution:
      'A full visual brand identity built from a single logo mark, brought to life across a WordPress site built on Elementor with a custom design system. Alongside the site, I delivered a suite of marketing content and templates for presentations, documents, and reports that the team could build off of for years to come.',
    outcome:
      'Forerunners launched with a web presence that matched the caliber of their work. The engagement continued over several years as the firm grew, adding new hires, new service offerings, and new industries. The site and brand evolved alongside the business.',
    images: [
      { src: '/images/forerunners-hero.png',       alt: 'Forerunners wordmark on dark background', caption: 'Wordmark — built out from the original logo mark into a full brand system' },
      { src: '/images/website4.png',               alt: 'Forerunners Consulting homepage',          caption: 'Homepage — "Strategy. Analytics. Change." with the cargo port hero and service cards', cols: 6 },
      { src: '/images/eventGraphic-v2.png',          alt: 'Forerunners event graphic',                caption: 'Event graphic — branded collateral for Forerunners client events',                    cols: 2 },
      { src: '/images/forerunners-resources.png',  alt: 'Forerunners Resources page',               caption: 'Resources page — whitepapers, blogs, and thought leadership content',                  cols: 4 },
    ],
    logos: [
      { src: '/images/white-logo.svg',   alt: 'Forerunners full logo lockup',  caption: 'The primary logo, prioritized for use across all branded material.'                          },
      { src: '/images/white-knight.svg', alt: 'Forerunners white knight mark', caption: 'The Knight is an alternate mark suited for smaller, more subtle spaces.' },
    ],
    artifacts: [
      { src: '/images/backGround5.svg',      alt: 'Forerunners background pattern / artifact graphic' },
      { src: '/images/background_image.png', alt: 'Forerunners branded photo treatment'               },
      { src: '/images/ForeRunnersSymbol.png', alt: 'Forerunners brand diamond symbol'                 },
    ],
    icons: [
      { src: '/images/ForeRunner_Chess-1.svg', alt: 'Forerunners chess icon 1' },
      { src: '/images/ForeRunner_Chess-2.svg', alt: 'Forerunners chess icon 2' },
      { src: '/images/ForeRunner_Chess-3.svg', alt: 'Forerunners chess icon 3' },
      { src: '/images/ForeRunner_Chess-4.svg', alt: 'Forerunners chess icon 4' },
      { src: '/images/ForeRunner_Chess-5.svg', alt: 'Forerunners chess icon 5' },
      { src: '/images/ForeRunner_Chess-6.svg', alt: 'Forerunners chess icon 6' },
    ],
    swatches: [
      { hex: '#cc1512', name: 'Brand Red'  },
      { hex: '#771c0c', name: 'Deep Red'   },
      { hex: '#1e0a00', name: 'Dark Maroon' },
      { hex: '#FFFFFF', name: 'White'      },
      { hex: '#86868B', name: 'Warm Grey'  },
      { hex: '#0C0E15', name: 'Near Black' },
    ],
    typography: [
      { name: 'Ubuntu',  role: 'Primary Font',   family: "'Ubuntu', sans-serif",                  googleFont: 'Ubuntu:wght@400;700' },
      { name: 'Verdana', role: 'Secondary Font',  family: "'Verdana', Geneva, Tahoma, sans-serif"  },
    ],
    links: [
      { label: 'Visit site', href: 'https://forerunnersconsulting.com/' },
    ],
  },
  {
    slug:       'frontega',
    discipline: 'web',
    label:      'WEB + BRAND / 2023',
    title:      'Frontega',
    meta:       'Web Design · Brand Identity · Marketing',
    tags:       ['React', 'Figma', 'Tailwind', 'Typography', 'Motion'],
    summary:    'Brand identity and marketing site for Frontega, SEP\'s investment arm. Designed and shipped in two weeks — logo to live site.',
    year:       '2023',
    role:       'Designer & Developer',
    client:     'Frontega (SEP Investment Arm)',
    duration:   '2 weeks',
    accentColor: '#142810',
    overview:
      'Frontega is the investment arm of Software Engineering Professionals (SEP). When the team needed a web presence to match the credibility of the ventures they back, I took it from concept to launch in two weeks. That meant handling the brand and the build at the same time.',
    storyTitles: ['The Ask', 'The Approach', 'The Solution', 'The Outcome'],
    challenge:
      'SEP needed a visual identity and digital presence for Frontega, its investment arm. To be taken seriously by potential partners, Frontega needed a logo and brand identity it could stand behind, plus a starter website that clearly communicated who they are and made it easy for partners to get in touch.',
    approach:
      'The logo was informed by SEP\'s hexagon, using it as the foundation for the mark. Unbounded, an open source font, was chosen for the lettering. The color palette kept it simple: black and white with a purple accent pulled from SEP\'s branding at the time.',
    solution:
      'With little to no budget, the site was built as a hand-coded HTML, CSS, and JavaScript SPA — mobile responsive, with a working contact form that notified Frontega members when someone reached out. Hosted and deployed via GitHub Pages.',
    outcome:
      'Frontega launched with a complete brand and site in two weeks. When the scope is clear and the constraints are real, I can deliver. This project is proof of that.',
    images: [
      { src: '/images/Frontega.png',         alt: 'Frontega marketing site homepage', caption: 'Frontega — marketing site homepage, designed and built in two weeks' },
      { src: '/images/frontega-website.png', alt: 'Frontega website detail',          caption: 'Frontega — site detail view', cols: 6 },
    ],
    icons: [],
    logos: [
      { src: '/images/frontega_logo-full.svg',   alt: 'Frontega primary logo',           caption: 'The primary logo used across all branded material.' },
      { src: '/images/frontega-symbol.svg',      alt: 'Frontega standalone symbol mark', caption: 'The standalone symbol for compact or icon-sized applications.' },
    ],
    typography: [
      { name: 'Unbounded', role: 'Display / Headings', family: "'Unbounded', sans-serif", googleFont: 'Unbounded:wght@400;700' },
      { name: 'Roboto',    role: 'Body / UI',          family: "'Roboto', sans-serif",    googleFont: 'Roboto:wght@400;700' },
    ],
    swatches: [
      { hex: '#000000', name: 'Black'      },
      { hex: '#ffffff', name: 'White'      },
      { hex: '#2F2F2F', name: 'Black Wash' },
      { hex: '#D9D9D9', name: 'Grey'       },
      { hex: '#6463EA', name: 'SEP Purple' },
    ],
    links: [
      { label: 'Visit site', href: 'https://frontega.com/' },
    ],
  },
  {
    slug:       'envista-corporate',
    featured:   true,
    discipline: 'web',
    label:      'WEB DEV / 2022',
    title:      'enVista Corporate Website',
    meta:       'Web Design · CMS · Information Architecture',
    tags:       ['WordPress', 'HubSpot', 'Figma', 'Elementor', 'SEO'],
    summary:    'Started as a graphic designer supplying a 15+ person marketing team with everything from icons to multipage client reports. Led the visual design and technical build of a full site overhaul in 2020 — covering IA, a searchable media hub, and HubSpot/WordPress integration.',
    year:       '2022',
    role:       'Lead Designer & Developer',
    client:     'enVista',
    duration:   '2 years, full-time',
    accentColor: '#1a3014',
    overview:
      'I joined enVista as a graphic designer on a 15+ person marketing team, working closely with the CMO across a wide range of deliverables: from small icons and one-pagers to large multipage reports built for clients to review in detail. In 2020, enVista undertook a full website overhaul and I stepped into a lead role covering both visual design and technical execution. That meant owning the information architecture for a layered navigation system that had to clearly represent a broad portfolio spanning supply chain strategy, enterprise systems, automation, and IT services. I also designed and built a searchable, filterable media hub for their thought leadership content including whitepapers, case studies, and blogs. On the technical side, HubSpot and other third-party tools had to be properly integrated with WordPress to support marketing campaigns, form flows, and analytics.',
    challenge: '',
    approach:  '',
    solution:  '',
    outcome:   '',
    responsibilities: [
      {
        icon:    'PenTool',
        title:   'Graphic Design',
        content: 'Supplied the marketing team with the full range of visual assets needed to operate: icons, one-pagers, presentation decks, and large multipage client reports. Every deliverable was built to brand standards and ready for distribution.',
      },
      {
        icon:    'SquareCode',
        title:   'Web Development',
        content: 'Led the visual design and technical execution of a full WordPress site overhaul. Owned the information architecture for the layered navigation and designed and built a searchable, filterable media hub for thought leadership content.',
      },
      {
        icon:    'MonitorPlay',
        title:   'Video Editing',
        content: 'Edited marketing videos and created branded motion graphics for digital channels. Also led the recording and live streaming of quarterly all-company meetings over Zoom, coordinating multiple presenters and hosting hundreds of global employees each session.',
      },
      {
        icon:    'Mail',
        title:   'Marketing Automation',
        content: 'Integrated HubSpot and other third-party tools with WordPress to power campaign landing pages, form flows, and analytics. Ensured marketing tech operated as a connected system rather than isolated tools.',
      },
    ],
    images: [
      { src: '/images/envista-hero.png',      alt: 'enVista corporate website homepage', caption: 'enVista — corporate marketing site homepage' },
      { src: '/images/envista-wbsite.png',    alt: 'enVista interior page',              caption: 'enVista — service landing page template', cols: 6 },
      { src: '/images/envista-website-2.png', alt: 'enVista page detail',                caption: 'enVista — page detail',                   cols: 3 },
      { src: '/images/envista-website-3.png', alt: 'enVista additional view',            caption: 'enVista — additional page view',           cols: 3 },
    ],
    icons: [
      { src: '/images/envista-icon.svg',   alt: 'enVista icon',   preserveColor: true }, // pink
      { src: '/images/envista-icon-1.svg', alt: 'enVista icon 1', preserveColor: true }, // yellow
      { src: '/images/envista-icon-2.svg', alt: 'enVista icon 2', preserveColor: true }, // mid-blue
      { src: '/images/envista-icon-6.svg', alt: 'enVista icon 6', preserveColor: true }, // orange
      { src: '/images/envista-icon-5.svg', alt: 'enVista icon 5', preserveColor: true }, // dark navy
      { src: '/images/envista-icon-3.svg', alt: 'enVista icon 3', preserveColor: true }, // green
      { src: '/images/envista-icon-4.svg', alt: 'enVista icon 4', preserveColor: true }, // pink
      { src: '/images/envista-icon-7.svg', alt: 'enVista icon 7', preserveColor: true }, // dark navy
    ],
    typography: [
      { name: 'Avenir FT',       role: 'Display / Headings', family: "'Avenir Next', 'Avenir', sans-serif" },
      { name: 'Libre Franklin',  role: 'Body / UI',          family: "'Libre Franklin', sans-serif", googleFont: 'Libre+Franklin:wght@400;600;700' },
    ],
    swatches: [
      { hex: '#003057', name: 'Navy Blue'  },
      { hex: '#C8922A', name: 'Gold'       },
      { hex: '#1BB0CE', name: 'Teal'       },
      { hex: '#FFFFFF', name: 'White'      },
      { hex: '#F4F4F4', name: 'Light Gray' },
      { hex: '#333333', name: 'Charcoal'   },
    ],
    links: [
      { label: 'Visit site', href: 'https://www.envistacorp.com/' },
    ],
  },
  {
    slug:       'gillnet-fishing-app',
    discipline: 'web',
    label:      'WEB APP / 2020',
    title:      'GillNet Fishing App',
    meta:       'UI Design · Web Application · Data Visualization',
    tags:       ['React', 'Figma', 'TypeScript', 'Mapping APIs'],
    summary:    'A web application built for fishing enthusiasts to log catches, track spots, and access conditions data in one place.',
    year:       '2020',
    role:       'Designer & Developer',
    client:     'Personal Project',
    duration:   'Personal project',
    accentColor: '#0c1e2a',
    overview:
      'GillNet started as a personal project born out of frustration with juggling multiple apps and notebooks to track fishing trips. The goal was a single tool that handled logging, location, and conditions without the bloat of consumer fishing apps built around social features.',
    challenge:
      'Fishing apps tend to fall into two camps: overly simple logbooks or feature-heavy platforms built for sponsored anglers. Building something in between — functional and focused without being stripped down — required knowing which features actually mattered in the field.',
    approach:
      'Started by mapping out how fishing trips actually unfold: before, during, and after. That framing shaped the feature set. Logging had to be fast and doable with one hand. Reviewing past trips and spotting patterns needed to be just as smooth back at a desk.',
    solution:
      'A React web app with trip logging, catch records, and a simple conditions dashboard. The UI was designed to work in direct sunlight on a phone without requiring an account or a data connection to log a catch.',
    outcome:
      'A working personal tool that gets used. The project also served as a testing ground for UI patterns later applied in client work.',
    images: [],
    links: [],
  },
]

// ─── GRAPHIC DESIGN & ILLUSTRATIONS ──────────────────────────────
export const graphicProjects = [
  {
    slug:       'raptor-poster-series',
    featured:   true,
    discipline: 'graphic',
    label:      'POSTER DESIGN / 2018',
    cardImage:  { src: '/images/raptor-poster-series-thumbnail.jpg', alt: 'Raptor Poster Series' },
    title:      'Raptor Poster Series',
    meta:       'Poster Design · Photo Editing · Typography',
    tags:       ['Adobe Photoshop', 'InDesign', 'Print Production'],
    summary:    'A personal series of large-format posters celebrating birds of prey. Each piece draws on the anatomical uniqueness of its subject, pairing heavily edited photography with a classical typographic system printed to full-bleed production specs.',
    year:       '2018',
    role:       'Designer',
    client:     'Personal Project',
    duration:   'N/A',
    accentColor: '#1a2e14',
    overview:
      'The Raptor Poster Series is a personal project driven by a long-standing interest in birds of prey and editorial design. Each poster is built around a single subject, leaning into the anatomical detail and uniqueness of each bird: the distinct silhouette of a wingspan, the structure of talons, the particular feather patterning that makes each species immediately recognizable. Though it is one of my older pieces, it remains one I am deeply proud of in both its final form and its execution.',
    challenge:
      'Personal projects are easy to start and hard to finish. The challenge was establishing a visual system tight enough to hold the series together across subjects while leaving room for each piece to have its own character.',
    approach:
      'Each poster starts with reference gathering and thumbnail sketching before any digital work begins. The illustration and type are developed together so neither feels like an afterthought. A shared grid and color philosophy run through the series without making every piece feel identical.',
    solution:
      'A growing series of large-format posters combining vector illustration with layered typographic composition. The visual language borrows from natural history print and scientific field guides while staying firmly in contemporary graphic design.',
    outcome:
      'An ongoing body of personal work that keeps illustration skills sharp outside of client work. Several prints have been shared at local design community events.',
    disciplines: [
      { label: 'Photo Editing',    detail: 'Using a combination of Adobe Creative Cloud products, primarily Photoshop, I worked with open source photography of each bird species and heavily altered them. Each subject was masked from its background and processed through a custom effect that transformed the photo to resemble the fine engraving style found in USD currency illustrations.' },
      { label: 'Typography',       detail: 'Where many designs default to pairing multiple typefaces, these posters take the opposite approach: a single typeface throughout. Garamond was chosen for its elegance, organic structure, and readability. Renowned as one of the most widely used typefaces in history and the gold standard for book printing and long-form body text, it also complemented the older compositional style of the series naturally.' },
      { label: 'Composition',      detail: 'The series was designed with a shared system and layout so each poster reads as part of a cohesive whole, while still having its own distinguishing details. Inspiration came from textbooks and scientific documents, leaning into a classical visual language. The goal was a poster you could imagine hanging in a nature center in a state park or in the office of someone who studies these birds professionally.' },
      { label: 'Print Production', detail: 'Each poster was produced on a production-level printer, with full responsibility for the end-to-end process: sourcing the printing paper, calibrating the machine and color profiles, and setting crop marks to ensure full bleed output. Special attention was given to how the pigment of the paper stock affects ink color, requiring adjustments to maintain the intended palette across different media.' },
    ],
    heroImages: [
      { src: '/images/raptor_poster_1.png', alt: 'Raptor Poster 1' },
      { src: '/images/raptor_poster_2.png', alt: 'Raptor Poster 2' },
      { src: '/images/raptor_poster_3.png', alt: 'Raptor Poster 3' },
    ],
    images: [],
    links: [],
  },
  {
    slug:       'reveel-branding',
    hideStory:  true,
    discipline: 'graphic',
    label:      'CONTRACT / 2024',
    title:      'Reveel Branding + Marketing Assets',
    meta:       'Visual Identity · Brand Design · Marketing',
    tags:       ['Illustrator', 'Figma', 'InDesign', 'Infographics', 'Slide Decks'],
    summary:    'Contract work with Reveel\'s VP of Marketing to expand their visual identity into infographics, slide decks, marketing collateral, and social media visual assets.',
    year:       '2024',
    role:       'Freelance Designer',
    client:     'Reveel',
    duration:   'Contract engagement',
    accentColor: '#1a2414',
    overview:
      'A focused contract with Reveel\'s VP of Marketing to extend their existing visual identity into a working asset library across four deliverable types: infographics, slide decks, marketing collateral and documents, and social media visuals.',
    challenge:
      'Working within an established identity rather than building from scratch. The job was to expand what existed without drifting from it, producing assets the team could use immediately across different channels and formats.',
    approach:
      'Worked directly with the VP of Marketing to understand where the brand needed to show up and what each format required. Infographics, decks, documents, and social assets each have different constraints — the visual system had to flex across all of them while staying consistent.',
    solution:
      'Infographics for data storytelling, branded slide decks for presentations, marketing collateral and documents for sales and communications, and a set of social media visual assets — all built on and extending Reveel\'s existing identity.',
    outcome:
      'Reveel\'s marketing team left the engagement with a ready-to-deploy library covering their core content formats, without needing to brief a designer for every piece.',
    images: [
      { src: '/images/reveel-hero.png',     alt: 'Reveel marketing and social media assets', caption: 'Reveel — marketing and social media asset suite' },
      { src: '/images/reveel-slide.png',    alt: 'Reveel branded slide deck',   caption: 'Reveel — branded slide deck',   cols: 3 },
      { src: '/images/reveel-Timeline.png', alt: 'Reveel timeline infographic', caption: 'Reveel — timeline infographic', cols: 3 },
      {
        src: '/images/socialBanner_1.png', alt: 'Reveel social banner 1',
        caption: 'Reveel — social media banners', cols: 3,
        stack: [
          { src: '/images/socialBanner_2.png', alt: 'Reveel social banner 2' },
          { src: '/images/socialBanner_3.png', alt: 'Reveel social banner 3' },
        ],
      },
    ],
    links: [],
  },
  {
    slug:       'esop-eom-poster-2025',
    featured:   true,
    discipline: 'graphic',
    label:      'POSTER DESIGN / 2025',
    title:      'ESOP EOM Poster — National Winner',
    meta:       'Poster Design · Print · Illustration',
    tags:       ['Illustrator', 'Print Design', 'Typography', 'TEA'],
    summary:    'Designed the winning poster for The ESOP Association\'s 2025 Employee Ownership Month contest, chosen from over 30 submissions nationwide.',
    year:       '2025',
    role:       'Graphic Designer',
    client:     'Software Engineering Professionals (SEP)',
    duration:   'Single project',
    accentColor: '#1a2e14',
    overview:
      'Every October, The ESOP Association invites employee-owned companies to submit a poster celebrating Employee Ownership Month. SEP\'s 2025 submission was chosen as the national winner from more than 30 entries. The poster was featured across TEA\'s October EOM events and online communications, and made available for purchase through the association\'s store.',
    challenge:
      'The brief called for a poster that could speak to a broad audience of employee owners across industries and company sizes. The piece needed to feel uplifting and unifying without defaulting to corporate clichés, and had to meet strict print specifications: printer-ready PDF at 300 DPI, sized 18x24 inches.',
    approach:
      'The concept centered on light as a shared metaphor. Growth, optimism, and the idea that employee owners are actively shaping something larger than themselves. Visual elements were built around warm, expansive imagery that let the tagline land as something felt, not just read.',
    solution:
      'A print-ready 18x24 poster anchored by the phrase "Together, We Shape the Light of Tomorrow." The composition paired layered illustration with strong typographic hierarchy, balancing warmth and professionalism for a wide audience.',
    outcome:
      'Selected as the national winner by The ESOP Association\'s judging panel. Judges highlighted the creative imagery and uplifting message as standouts among more than 30 submissions from employee-owned companies across the country.',
    images: [
      {
        src:            'https://assets-tea.s3.us-east-2.amazonaws.com/assets/public/styles/hero/public/2026-03/Jake_Greene_ESOP_Poster-final_1000px.jpg?itok=VegvJ_QI',
        alt:            '2025 ESOP Employee Ownership Month winning poster',
        caption:        '"Together, We Shape the Light of Tomorrow" — 2025 EOM national winning poster',
        objectPosition: 'top center',
      },
    ],
    links: [
      { label: 'View on ESOP Association', href: 'https://www.esopassociation.org/eom-poster-contest' },
    ],
  },
  {
    slug:       'sep-frontega-branding',
    discipline: 'graphic',
    label:      'BRAND DESIGN / 2024',
    title:      'SEP + Frontega Branding Assets',
    meta:       'Brand Design · Internal Assets · Print',
    tags:       ['Illustrator', 'Figma', 'Print', 'Brand Guidelines'],
    summary:    'Graphic design assets created for Software Engineering Professionals and Frontega — event materials, internal brand collateral, and print pieces produced as part of in-house design work.',
    year:       '2024',
    role:       'Senior UX Designer',
    client:     'Software Engineering Professionals (SEP)',
    duration:   'Ongoing',
    accentColor: '#1c3016',
    overview:
      'As part of my role at SEP, design work extends beyond digital products into the physical and internal brand space. This covers event graphics, print collateral, internal communication assets, and brand work for Frontega — SEP\'s investment arm — alongside one-off pieces that support the company and its culture.',
    challenge:
      'Internal brand work often gets treated as lower priority than client work. The challenge is producing assets that reflect the same care and craft while fitting around product commitments and moving on tight timelines.',
    approach:
      'Each piece is approached the same way as client work. Brief, reference, concept, execution. Working within an established brand means the constraint is consistency and staying aligned with existing guidelines while still finding room to make each piece interesting.',
    solution:
      'A range of deliverables including event graphics, print materials, and branded internal assets. Work that shows up at company events, on walls, in presentations, and across internal communications.',
    outcome:
      'Ongoing contribution to how SEP presents itself internally and externally at the graphic design level, alongside the product and UX work.',
    images: [],
    links: [],
  },
]

// ─── Helpers ──────────────────────────────────────────────────────
export const allProjects = [...uxProjects, ...webProjects, ...graphicProjects]

/** Returns featured projects in the explicit carousel order defined below.
 *  To reorder, change the slug array. To add/remove, toggle featured: true/false above. */
export function getFeaturedProjects() {
  const order = [
    'forerunners-consulting',
    'financial-forecasting-software',
    'esop-eom-poster-2025',
    'envista-corporate',
    'raptor-poster-series',
  ]
  const featured = allProjects.filter(p => p.featured)
  return order.map(slug => featured.find(p => p.slug === slug)).filter(Boolean)
}

export function getProjectBySlug(slug) {
  return allProjects.find(p => p.slug === slug) ?? null
}

export function getAdjacentProjects(slug, discipline) {
  const pool = discipline === 'graphic' ? graphicProjects
             : discipline === 'web'     ? webProjects
             : uxProjects
  const idx  = pool.findIndex(p => p.slug === slug)
  return {
    prev: idx > 0            ? pool[idx - 1] : null,
    next: idx < pool.length - 1 ? pool[idx + 1] : null,
  }
}
