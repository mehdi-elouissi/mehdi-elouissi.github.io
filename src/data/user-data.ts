export const profile = {
  firstName: 'Elmehdi',
  lastName: 'Elouissi',
  role: 'Backend & full-stack developer',
  location: 'Lille, France',
  email: 'elmehdimokhtarelouissi@gmail.com',
  resume: '/Cv.pdf',
  photo: '/images/profile-pic.jpg',
  status: 'Looking for a backend or full-stack role in a product team',
  links: {
    linkedin: 'https://www.linkedin.com/in/mehdi-elouissi/',
    github: 'https://github.com/mehdi-elpouissi',
    whatsapp: 'https://wa.me/33753069064?text=Hi%20Mehdi,%20I%20saw%20your%20portfolio!',
  },
  languages: 'Arabic (native), French (B2), English (B2)',
  interests: 'Drawing, football, basketball, swimming',
}

export interface TimelineItem {
  date: string
  company: string
  place: string
  role: string
  details: string[]
}

export const experiences: TimelineItem[] = [
  {
    date: 'Feb 2026 – Nov 2026',
    company: 'EVIAS',
    place: 'Remote, pre-launch startup',
    role: 'Full-stack developer',
    details: [
      'Built Core with Spring Boot, Angular and FastAPI: real-time multi-agent chat over WebSocket/STOMP, multi-role authentication, online payments and AI services.',
      'Built BVE  with NestJS, React and FastAPI: AI image and video generation, speech synthesis and recognition, role and file management.',
      'Set up the team’s Jira/Scrum workflow and onboarded a new developer.',
    ],
  },
  {
    date: 'Oct 2025 – Feb 2026',
    company: 'SARL RAYANOX',
    place: 'Oran, Algeria',
    role: 'Software engineer',
    details: [
      'Developed custom Odoo modules and updated a module running in production.',
      'Designed multi-department Power BI dashboards from Odoo and CSV data, including cleaning and validating the data.',
      'Built an internal Flutter app for managing trade fairs, deployed GLPI and trained the teams on it.',
    ],
  },
]

export const education: TimelineItem[] = [
  {
    date: '2026 – 2027',
    company: 'Université de Lille',
    place: 'Lille, France',
    role: 'M1 MIAGE, computer science applied to business management',
    details: [],
  },
  {
    date: '2020 – 2025',
    company: 'École Nationale Polytechnique d’Oran',
    place: 'Oran, Algeria',
    role: 'State engineering degree, information systems engineering & management',
    details: ['Ranked 2nd in class.'],
  },
]

export const skillGroups = [
  { name: 'Backend', items: ['Java', 'Spring Boot', 'Express', 'Python / FastAPI'] },
  { name: 'Architecture', items: ['Microservices', 'Apache Kafka', 'Keycloak', 'Clean Architecture', 'SOLID', 'UML'] },
  { name: 'Front & mobile', items: ['React', 'TypeScript', 'Flutter', 'Dart'] },
  { name: 'Data', items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Power BI'] },
  { name: 'DevOps & tools', items: ['Docker', 'Docker Compose', 'Git / GitHub', 'Jira (Scrum)'] },
]

export interface ProjectLink {
  kind: 'live' | 'github' | 'store'
  label: string
  url: string
}

export interface ProjectPalette {
  bg: string
  fg: string
  muted: string
  accent: string
  line: string
}

export interface Project {
  id: number
  title: string
  tagline: string
  description: string
  about: string
  topTechnologies: string[]
  links: ProjectLink[]
  durations: string
  role: string
  platforms: string[]
  year: string
  keyFeatures: string[]
  thumbnail?: string
  screenshots: string[]
  captions?: string[]
  /** Desktop web app screenshots get a browser frame. */
  kind: 'web' | 'mobile'
  featured?: boolean
  company?: string
  status?: string
  highlights?: string[]
  palette?: ProjectPalette
}

const shots = (dir: string, prefix: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/${dir}/${prefix}-${String(i + 1).padStart(2, '0')}.jpg`)

export const projects: Project[] = [
  {
    id: 6,
    title: 'Core',
    tagline: 'An AI company in a browser tab',
    company: 'EVIAS',
    description:
      'A business, marketing and finance advisory platform run by three AI “chiefs”. Users pick one, talk it through in real time, and the rest of the team keeps working in the background.',
    about:
      'Core gives small businesses a team of AI advisors. Selva leads and advises, Aria handles creative work and Gilderts analyses the numbers. Behind the conversation sits a Spring Boot backend that handles organizations, multi-role access, subscriptions and credit payments, plus a FastAPI layer that runs the agents. Chats stream over WebSocket/STOMP so several agents can answer in the same thread. Agents can also run on a schedule, produce deliverables (images, videos, PDFs) and report weekly progress on execution plans.',
    highlights: [
      'Real-time multi-agent chat over WebSocket/STOMP',
      'Organizations, roles, subscription plans and credit top-ups with online payment',
      'Scheduled automations that run agents without anyone in the chat',
    ],
    topTechnologies: ['Spring Boot', 'Angular', 'FastAPI', 'WebSocket / STOMP', 'PostgreSQL', 'Docker'],
    links: [{ kind: 'live', label: 'core.evias.io', url: 'https://core.evias.io' }],
    durations: '5 months',
    role: 'Full-stack developer',
    platforms: ['Web'],
    year: '2026',
    keyFeatures: [
      'Multi-agent chat',
      'Multi-role authentication',
      'Organizations & workspaces',
      'Subscriptions & credits',
      'Online payment',
      'Scheduled automations',
      'Generated deliverables',
      'Weekly execution reports',
    ],
    thumbnail: '/images/core/core-01.jpg',
    screenshots: shots('core', 'core', 11),
    captions: [
      'Control room: pick one of three AI chiefs to talk to',
      'Sign-in',
      'Workspace menu: council, memory, gallery, organizations',
      'Admin dashboard',
      'Subscription plans',
      'Credit top-ups with online payment',
      'Deliverables produced by the agents',
      'Automations that run agents on a schedule',
      'Creating an automation',
      'Creating an organization',
      'Profile and password settings',
    ],
    kind: 'web',
    featured: true,
    palette: { bg: '#F6F8F7', fg: '#14231C', muted: '#5D6E66', accent: '#2F9E6E', line: 'rgba(20,35,28,0.14)' },
  },
  {
    id: 5,
    title: 'BVE',
    tagline: 'Visual Brand Engine: AI content production for brands',
    company: 'EVIAS',
    description:
      'An internal studio for producing brand content with AI: influencer videos, product showcases and voice-overs, tracked from brief to delivery with the cost of every run.',
    about:
      'BVE (Visual Brand Engine) is where the EVIAS team produces content for clients. A producer opens a client project, picks a workflow (influencer or product) and a mode: motion transfer from a real performance, voice and lip-sync, or a fully automated pipeline that writes, composes and animates on its own. Each job moves through a queue from queued to completed, with review steps when a result needs another pass. The NestJS backend handles roles, files and job state; a FastAPI service calls the image, video and voice models and reports what each run cost.',
    highlights: [
      'Image and video generation, speech synthesis and voice recognition',
      'Job queue with review stages, from queued to completed',
      'Per-run cost tracking across workflows and team members',
    ],
    topTechnologies: ['NestJS', 'React', 'FastAPI', 'PostgreSQL', 'Docker'],
    links: [{ kind: 'live', label: 'app.evias.io', url: 'https://app.evias.io' }],
    durations: '5 months',
    role: 'Full-stack developer',
    platforms: ['Web'],
    year: '2026',
    keyFeatures: [
      'AI image & video generation',
      'Speech synthesis & recognition',
      'Lip-sync workflows',
      'Job queue with review',
      'Role management',
      'File & asset management',
      'Cost tracking',
    ],
    thumbnail: '/images/bve/bve-01.jpg',
    screenshots: shots('bve', 'bve', 6),
    captions: [
      'Influencer System: choose how the video gets made',
      'Client projects',
      'Jobs queue, from queued to completed',
      'AI workflows grouped by system',
      'Operations overview with cost tracking',
      'Sign-in',
    ],
    kind: 'web',
    featured: true,
    palette: { bg: '#0B100F', fg: '#E6EFEB', muted: '#8A9A94', accent: '#5CC8AE', line: 'rgba(230,239,235,0.14)' },
  },

  {
    id: 2,
    title: 'PharmaBot',
    tagline: 'RAG chatbot for pharmacies, published research',
    description:
      'A pharmaceutical assistant built on retrieval-augmented generation and a knowledge graph, with a Flutter app on top. My final-year engineering project.',
    about:
      'PharmaBot helps pharmacies get accurate answers about the drugs they stock. It combines a RAG architecture with a knowledge graph built from real pharmaceutical data, served by FastAPI and used through a Flutter mobile app. The work led to a scientific paper published by Springer in 2026.',
    topTechnologies: ['Flutter', 'FastAPI', 'RAG', 'Knowledge Graph', 'WebSockets'],
    links: [{ kind: 'github', label: 'GitHub', url: 'https://github.com/dadixCod/pharmabot-readme' }],
    durations: '6 months',
    role: 'Full-stack developer',
    platforms: ['iOS', 'Android'],
    year: '2025',
    keyFeatures: ['RAG pipeline', 'Knowledge graph', 'OpenRouter API', 'WebSockets', 'In-app PDF viewer'],
    thumbnail: '/images/pharmabot/Thumbnail.png',
    screenshots: ['/images/pharmabot/Thumbnail.png', '/images/pharmabot/1.png', '/images/pharmabot/2.png', '/images/pharmabot/3.png'],
    kind: 'mobile',
    status: 'Paper published, Springer 2026',
  },
  {
    id: 0,
    title: 'Quantify',
    tagline: 'Offline shop manager for barbers and salons',
    description:
      'Queue, ticket and payment management for small service businesses, across several shops, working 100% offline.',
    about:
      'Quantify is built for barbershops, salons and other small service businesses. Owners manage several shops, clients, queues and tickets, track payments and follow their income, all without an internet connection.',
    topTechnologies: ['Flutter', 'Dart', 'SQLite', 'Bloc', 'Lottie'],
    links: [
      { kind: 'store', label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.dadix.quantify' },
      { kind: 'github', label: 'GitHub', url: 'https://github.com/dadixcod/quantify-readme' },
    ],
    durations: '3 months',
    role: 'Mobile developer',
    platforms: ['iOS', 'Android'],
    year: '2025',
    keyFeatures: ['Multiple shops', 'Fully offline', 'Clean Architecture', 'Bloc', 'Notifications', 'Multiple languages', 'Multiple currencies', 'Themes'],
    thumbnail: '/images/quantify/Thumbnail.png',
    screenshots: [
      '/images/quantify/Thumbnail.png',
      '/images/quantify/OnBoarding Dark.png',
      '/images/quantify/OnBoarding Light.png',
      '/images/quantify/MULTI STEP FORM P1.png',
      '/images/quantify/MULTI STEP FORM P2.png',
      '/images/quantify/Tickets Screen P1.png',
      '/images/quantify/Tickets Screen P2.png',
      '/images/quantify/Clients Screen P1.png',
      '/images/quantify/Clients Screen P2.png',
      '/images/quantify/Statistics Screen.png',
      '/images/quantify/Settings Screen.png',
      '/images/quantify/More Screen.png',
    ],
    kind: 'mobile',
    status: 'On Google Play',
  },
  {
    id: 8,
    title: 'Nowline',
    tagline: 'A calm planner for habits, days and sleep',
    description:
      'Habits and streaks, a top three for the day, a live day plan, sleep, runs, goals and books. Native iOS and Android apps on one secure backend.',
    about:
      'Nowline started as a single-file HTML planner I used every day, and grew into a full product built end to end. Two native apps, SwiftUI on iOS and Jetpack Compose on Android, share a Spring Boot API with PostgreSQL. Sign-in goes through Keycloak with PKCE, plus Google and Apple. Runs can be imported from Strava, and Nowline Premium is sold through Stripe and RevenueCat. Daily check-ins work offline: writes are queued on the device and replayed once the server is reachable. Reminders are written by the server, and accounts are deleted after a 15-day grace period.',
    topTechnologies: ['SwiftUI', 'Jetpack Compose', 'Spring Boot', 'Keycloak', 'PostgreSQL', 'RevenueCat', 'Docker'],
    links: [],
    durations: '—',
    role: 'Full-stack & mobile developer',
    platforms: ['iOS', 'iPadOS', 'Android'],
    year: '2026',
    keyFeatures: [
      'Habits & streaks',
      'Live day plan',
      'Sleep & runs',
      'Goals with steps',
      'Strava import',
      'Offline first',
      'Keycloak (PKCE, Google, Apple)',
      'Subscriptions with Stripe & RevenueCat',
      'Server-written reminders',
      'Light & dark mode',
    ],
    thumbnail: '/images/nowline/01-hero.png',
    screenshots: [
      '/images/nowline/01-hero.png',
      '/images/nowline/02-two-native-apps.png',
      '/images/nowline/03-features.png',
      '/images/nowline/04-ipad.png',
      '/images/nowline/05-architecture.png',
    ],
    captions: [
      'Native iOS and Android apps on one backend',
      'Two native apps: SwiftUI and Jetpack Compose',
      'A live day plan, forgiving streaks and goals in small steps',
      'iPad layouts',
      'Under the hood: architecture and the Premium paywall',
    ],
    kind: 'mobile',
    status: 'Coming to the stores',
  },
  {
    id: 7,
    title: 'Marchi',
    tagline: 'B2B marketplace for agricultural wholesale',
    description:
      'Connects agricultural wholesalers with retailers, with real-time chat and notifications.',
    about:
      'Marchi is a B2B marketplace where wholesalers and retailers of agricultural products find each other, negotiate in real-time chat and get notified about new offers. It started on Firebase; I migrated it to a dedicated REST API built with Node.js and Express, secured with JWT.',
    topTechnologies: ['Flutter', 'Node.js', 'Express', 'JWT'],
    links: [],
    durations: '—',
    role: 'Full-stack developer',
    platforms: ['Android'],
    year: '2025',
    keyFeatures: ['Real-time chat', 'Notifications', 'Firebase to REST migration', 'JWT authentication'],
    screenshots: [],
    kind: 'mobile',
    status: 'On Google Play',
  },
  {
    id: 1,
    title: 'Researcher Agent',
    tagline: 'Voice-driven AI research assistant',
    description:
      'Ask a complex question out loud and get a deep, structured answer read back to you.',
    about:
      'Researcher Agent is an MVP of an AI research assistant. Questions come in by voice through speech-to-text, the agent gathers and structures an answer, and text-to-speech reads it back.',
    topTechnologies: ['Flutter', 'Dart', 'OpenAI', 'WebSockets', 'Bloc'],
    links: [{ kind: 'github', label: 'GitHub', url: 'https://github.com/dadixCod/researcher-readme' }],
    durations: '1 month',
    role: 'Mobile developer',
    platforms: ['iOS', 'Android'],
    year: '2025',
    keyFeatures: ['Speech recognition', 'OpenAI integration', 'Text-to-speech', 'Animated color field', 'WebSockets'],
    thumbnail: '/images/researcher/Thumbnail.png',
    screenshots: ['/images/researcher/Thumbnail.png', '/images/researcher/1.png'],
    kind: 'mobile',
  },
  {
    id: 4,
    title: 'Fairs Rayanox',
    tagline: 'Internal app for running trade fairs',
    description:
      'Replaces spreadsheets for organizing RAYANOX’s trade fairs: events, staff assignments and tasks in one place.',
    about:
      'Fairs Rayanox is an internal app built for SARL RAYANOX to manage the trade fairs and exhibitions the company attends. It covers creating and scheduling fairs, assigning employees, tracking tasks and status updates, and syncs with the company’s Odoo ERP.',
    topTechnologies: ['Flutter', 'Dart', 'Odoo', 'REST API'],
    links: [],
    durations: '2 months',
    role: 'Mobile developer',
    platforms: ['Android'],
    year: '2025',
    keyFeatures: ['Fair management', 'Employee assignment', 'Task tracking', 'Odoo integration'],
    screenshots: [],
    kind: 'mobile',
    status: 'Internal',
  },
]

export const liveLink = (p: Project) => p.links.find(l => l.kind === 'live')
