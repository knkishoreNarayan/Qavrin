export const STUDIO_NAV = [
  { id: 'services', label: 'Services and build scope', short: 'Services', href: '#services' },
  { id: 'work', label: 'Selected studio work', short: 'Work', href: '#work' },
  { id: 'motion', label: 'Studio motion reels', short: 'Motion', href: '#motion' },
  { id: 'process', label: 'Studio build process', short: 'Process', href: '#process' },
  { id: 'questions', label: 'Questions', short: 'Questions', href: '#questions' },
];

export const DISCIPLINES = [
  {
    id: 'brand',
    href: '#services',
    name: 'QAVRIN Brand Identity',
    summary: 'Geometric monograms, custom wordmarks, typography systems, and color architecture.',
    deliverables: 'Monogram SVG, palette tokens, social grid',
    src640: '/media/work-brand-640.jpg',
    src1200: '/media/work-brand-1200.jpg',
    width: 1200,
    height: 1780,
    alt: 'Studio table with aluminum workstation and minimal ceramic cup',
  },
  {
    id: 'web',
    href: '#work',
    name: 'QAVRIN Web Engineering',
    summary: 'Responsive marketing flagships, static React builds, and accessible component kits.',
    deliverables: 'Vite, React, zero-backend CDN bundle',
    src640: '/media/studio-sunlit-640.jpg',
    src1200: '/media/studio-sunlit-1200.jpg',
    width: 1200,
    height: 800,
    alt: 'Laptop workstation on sunlit timber studio desk',
  },
  {
    id: 'apps',
    href: '#process',
    name: 'QAVRIN Mobile Apps and UI/UX',
    summary: 'Cross-platform mobile product interfaces, interaction states, and usability audits.',
    deliverables: 'iOS and Android UI, prototypes, design tokens',
    src640: '/media/work-app-640.jpg',
    src1200: '/media/work-app-1200.jpg',
    width: 1200,
    height: 800,
    alt: 'Focused timber desk workstation for mobile interface engineering',
  },
  {
    id: 'motion',
    href: '#motion',
    name: 'QAVRIN Digital Motion',
    summary: 'Real-photo match-cut reels, interface transitions, and 60fps launch storytelling.',
    deliverables: '60fps portrait reels, interactive transitions',
    src640: '/media/work-motion-640.jpg',
    src1200: '/media/work-motion-1200.jpg',
    width: 1200,
    height: 800,
    alt: 'Minimal walnut creative studio desk setup with aluminum laptop',
  },
];

export const WORK_CASES = [
  {
    id: 'identity-system',
    title: 'Warm Beige Brand Identity',
    discipline: 'Brand Identity',
    summary: 'Three-arm geometric chevron monogram paired with charcoal grounds and warm beige hierarchy.',
    src640: '/media/studio-sunlit-640.jpg',
    src1200: '/media/studio-sunlit-1200.jpg',
    width: 1200,
    height: 800,
    alt: 'Back-lit laptop workspace on timber bench in natural morning daylight',
  },
  {
    id: 'static-flagship',
    title: 'Static React Web Architecture',
    discipline: 'Web Design',
    summary: 'Equal-edge 12-column Swiss layout compiled to static bundles for zero-server deployment.',
    src640: '/media/work-motion-640.jpg',
    src1200: '/media/work-motion-1200.jpg',
    width: 1200,
    height: 800,
    alt: 'Walnut studio setup arranged for frontend engineering workflow',
  },
  {
    id: 'mobile-architecture',
    title: 'Mobile Product Interface System',
    discipline: 'Mobile & UI/UX',
    summary: 'Touch-ready mobile screens, high-contrast typography tokens, and accessible component states.',
    src640: '/media/work-app-640.jpg',
    src1200: '/media/work-app-1200.jpg',
    width: 1200,
    height: 800,
    alt: 'Studio desk beside window with minimalist dark laptop workstation',
  },
];

export const PROCESS_STEPS = [
  {
    phase: 'Phase 01',
    title: '01 Studio positioning and brief',
    detail: 'Lock studio naming, pronunciation (KAV-rin), target audience, and visual constraints first.',
    specLabel: '01 Brand brief',
  },
  {
    phase: 'Phase 02',
    title: '02 Creative design system',
    detail: 'Define geometric marks, grid geometry, accessible contrast, and verified studio photography.',
    specLabel: '02 Design system',
  },
  {
    phase: 'Phase 03',
    title: '03 Static studio edge bundle',
    detail: 'Ship clean JavaScript React code and optimized static assets verified across desktop, tablet, and phone.',
    specLabel: '03 Edge bundle',
  },
];

export const STUDIO_METRICS = [
  { label: 'Core disciplines', value: 4, suffix: '' },
  { label: 'Palette tokens', value: 5, suffix: '' },
  { label: 'Frame rate target', value: 60, suffix: 'fps' },
  { label: 'Static frontend build', value: 100, suffix: '%' },
];

export const STUDIO_AVATARS = [
  {
    id: 'brand-director',
    role: 'Brand Identity',
    src: '/media/avatar-01-400.jpg',
    alt: 'Hand-drawn charcoal and orange crayon avatar representing QAVRIN Brand Identity',
  },
  {
    id: 'creative-tech',
    role: 'Web Engineering',
    src: '/media/avatar-02-400.jpg',
    alt: 'Hand-drawn charcoal and orange crayon avatar representing QAVRIN Web Engineering',
  },
  {
    id: 'uiux-designer',
    role: 'Mobile UI/UX',
    src: '/media/avatar-03-400.jpg',
    alt: 'Hand-drawn charcoal and orange crayon avatar representing QAVRIN Mobile UI/UX',
  },
  {
    id: 'motion-lead',
    role: 'Digital Motion',
    src: '/media/avatar-04-400.jpg',
    alt: 'Hand-drawn charcoal and orange crayon avatar representing QAVRIN Digital Motion',
  },
];

export const STUDIO_FAQS = [
  {
    question: 'Services the studio builds for teams',
    answer: 'QAVRIN builds brand identities, websites, mobile app interfaces, UI/UX systems, and interactive motion assets under unified design direction.',
  },
  {
    question: 'Free static hosting for studio websites',
    answer: 'The entire site compiles to static HTML, CSS, JavaScript, and local media via Vite and React, deploying free on Cloudflare Pages, Vercel, or Netlify.',
  },
  {
    question: 'Studio charcoal, beige, and orange palette',
    answer: 'Charcoal (#202020) and warm beige (#D8D1C5) keep primary identity work architectural, while vibrant orange (#F15A24) marks primary interactive actions.',
  },
  {
    question: 'Studio pronunciation and legal status',
    answer: 'QAVRIN is pronounced KAV-rin with stress on the first syllable. It is currently a proposed studio name awaiting formal trademark and company registration clearance.',
  },
];
