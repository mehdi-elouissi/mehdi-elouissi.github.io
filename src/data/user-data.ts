export const experiences = [
  {
    date: "February 2026 – Present",
    company: "EVIAS",
    companyIcon: '/icons/globe.svg',
    role: "Lead Developer · Remote",
    details: [
      "Head of all technical development — leading architecture decisions across React, NestJS, and AI service integrations",
      "Building and shipping full-stack products for clients across multiple industries",
      "Integrating cutting-edge AI / LLM services into production-grade applications",
    ],
  },
  {
    date: "October 2025 – February 2026",
    company: "SARL RAYANOX",
    companyIcon: '/icons/smartphone.svg',
    role: "IT Developer",
    details: [
      "Built and refactored 2 mobile applications from scratch using Flutter",
      "Developed and customised Odoo ERP modules for internal business workflows",
      "Designed Power BI dashboards and analytics reports for executive reporting",
    ],
  },
]

export const education = [
  {
    date: "2020 – 2025",
    company: "Ecole Nationale Polytechnique d'Oran",
    companyIcon: '/images/logo_enpo.png',
    role: "Master & Engineering Degree — Engineering & Management of Information Systems",
    details: [
      "Ranked 2nd in class",
      "Coursework: Web Dev, Mobile Dev, Project Management, Process Management",
    ],
  },
  {
    date: "2017 – 2020",
    company: "Emir Abdelkader High School",
    companyIcon: '/icons/school.svg',
    role: "Baccalauréat in Experimental Science",
    details: [
      "Graduated with Honors",
    ],
  },
]

export const technologies = [
  { icon: "/icons/flutter.svg", name: "Flutter" },
  { icon: "/icons/dart.svg", name: "Dart" },
  { icon: "/icons/kotlin.svg", name: "Kotlin" },
  { icon: "/icons/react-native.svg", name: "React" },
  { icon: "/icons/typescript.svg", name: "TypeScript" },
  { icon: "/icons/javascript.svg", name: "JavaScript" },
  { icon: "/icons/NestJS.svg", name: "NestJS" },
  { icon: "/icons/node-js.svg", name: "Node.js" },
  { icon: "/icons/express-js.svg", name: "Express" },
  { icon: "/icons/postgresql.svg", name: "PostgreSQL" },
  { icon: "/icons/Mongodb-icon.svg", name: "MongoDB" },
  { icon: "/icons/firebase.svg", name: "Firebase" },
  { icon: "/icons/git.svg", name: "Git" },
  { icon: "/icons/html.svg", name: "HTML" },
  { icon: "/icons/css.svg", name: "CSS" },
]

export interface ProjectLink {
  iconSrc: string
  alt: string
  url: string
}

export interface Project {
  id: number
  title: string
  description: string
  about: string
  topTechnologies: string[]
  links: ProjectLink[]
  durations: string
  role: string
  platforms: string[]
  year: string
  keyFeatures: string[]
  thumbnail: string
  screenshots: string[]
}

export const projects: Project[] = [
  {
    id: 0,
    title: "Quantify — Shop Manager",
    description: "A practical mobile app built for small businesses — barbershops, salons, service providers. Client management, payment tracking, and income monitoring in one place. Works fully offline.",
    about: "Quantify is a practical mobile app built for small businesses such as barbershops, salons, and service providers. It enables client management, payment tracking, and income monitoring in one place, offering a simple and reliable tool to keep daily operations organized—even without internet access.",
    topTechnologies: ["Flutter", "Dart", "SQLite", "Bloc", "Lottie"],
    links: [
      { iconSrc: '/icons/github.svg', alt: 'GitHub', url: "https://github.com/dadixcod/quantify-readme" },
    ],
    durations: "3 months",
    role: "Full Stack Mobile Developer",
    platforms: ["iOS", "Android"],
    year: "2025",
    keyFeatures: [
      "Multiple themes",
      "Multiple Stores",
      "Clean Architecture",
      "Bloc State Management",
      "Push Notifications",
      "Multiple Languages",
      "Multiple Currencies",
    ],
    thumbnail: "/images/quantify/Thumbnail.png",
    screenshots: [
      "/images/quantify/Thumbnail.png",
      "/images/quantify/OnBoarding Dark.png",
      "/images/quantify/OnBoarding Light.png",
      "/images/quantify/MULTI STEP FORM P1.png",
      "/images/quantify/MULTI STEP FORM P2.png",
      "/images/quantify/Tickets Screen P1.png",
      "/images/quantify/Tickets Screen P2.png",
      "/images/quantify/Clients Screen P1.png",
      "/images/quantify/Clients Screen P2.png",
      "/images/quantify/Statistics Screen.png",
      "/images/quantify/Settings Screen.png",
      "/images/quantify/More Screen.png",
    ],
  },
  {
    id: 1,
    title: "Researcher Agent",
    description: "An AI-powered research app that gathers deep, structured answers to complex questions. Voice-triggered via Speech-to-Text and responds back via Text-to-Speech.",
    about: "The Researcher agent is an MVP that consist of building and AI Powered application that help the user gather some deep information about his complex question. The app can trigger questions via Voice with Speech to Text techniques, and talk back via Text to speech techniques.",
    topTechnologies: ["Flutter", "Dart", "OpenAI", "WebSockets", "Bloc"],
    links: [
      { iconSrc: '/icons/github.svg', alt: 'GitHub', url: "https://github.com/dadixCod/researcher-readme" },
    ],
    durations: "1 month",
    role: "Full Stack Mobile Developer",
    platforms: ["iOS", "Android"],
    year: "2025",
    keyFeatures: [
      "Speech Recognition",
      "OpenAI Integration",
      "Text to Speech",
      "Animated Color Movement",
      "Bloc State Management",
      "Web Sockets",
    ],
    thumbnail: "/images/researcher/Researcher_Thumbnail.png",
    screenshots: [
      "/images/researcher/Researcher_Thumbnail.png",
      "/images/researcher/1.png",
      "/images/researcher/2.png",
    ],
  },
  {
    id: 2,
    title: "Portfolio V1",
    description: "The first iteration of this portfolio — a pure React single-page site. Clean, animated, and the starting point of what you're looking at now.",
    about: "The first version of this portfolio. It was designed by React pure, clean, elegant one single page. The first step is always followed by the next one, and this was the first.",
    topTechnologies: ["React", "JavaScript", "CSS", "Framer Motion"],
    links: [
      { iconSrc: '/icons/github.svg', alt: 'GitHub', url: "https://github.com/dadixCod/portfolio" },
      { iconSrc: '/icons/globe.svg', alt: 'Live', url: "https://dadixcod-v1.netlify.app/" },
    ],
    durations: "1 month",
    role: "Frontend Developer",
    platforms: ["Web"],
    year: "2024",
    keyFeatures: [
      "One Page Scroll",
      "Animated content",
      "Direct email integration",
      "React JS",
    ],
    thumbnail: "/images/portfoliov1/Thumbnail.png",
    screenshots: [
      "/images/portfoliov1/Thumbnail.png",
      "/images/portfoliov1/1.png",
      "/images/portfoliov1/2.png",
      "/images/portfoliov1/3.png",
      "/images/portfoliov1/4.png",
    ],
  },
  {
    id: 3,
    title: "Pharmabot",
    description: "An AI pharmaceutical chatbot built on a RAG architecture with Knowledge Graphs. Helps pharmacies access accurate drug data instantly via a Flutter frontend and FastAPI backend.",
    about: "Pharmabot is an AI Pharmaceutical Chatbot that helps pharmacies access relevant data about their drugs. Building a RAG architecture was challenging especially with real data — working with Knowledge Graphs, FastAPI, and Flutter resulted in this powerful application.",
    topTechnologies: ["Flutter", "Dart", "FastAPI", "RAG", "Knowledge Graph"],
    links: [
      { iconSrc: '/icons/github.svg', alt: 'GitHub', url: "https://github.com/dadixCod/pharmabot-readme" },
    ],
    durations: "6 months",
    role: "Full Stack Developer",
    platforms: ["iOS", "Android"],
    year: "2025",
    keyFeatures: [
      "Open Router API",
      "Web Sockets",
      "RAG integration",
      "Knowledge Graphs",
      "Web View PDF",
    ],
    thumbnail: "/images/pharmabot/Thumbnail.png",
    screenshots: [
      "/images/pharmabot/Thumbnail.png",
      "/images/pharmabot/1.png",
      "/images/pharmabot/2.png",
      "/images/pharmabot/3.png",
    ],
  },
  {
    id: 4,
    title: "My MIB",
    description: "An advanced personal finance app built with Flutter. Track income and expenses with custom categories, visual analytics, and multi-language support (Arabic, English, French).",
    about: "An Advanced financial management app developed with Flutter and Dart. Easily track expenses and incomes with customizable categories. Gain insights into your spending habits with detailed analytics. Available in Arabic, English, and French with secure authentication options.",
    topTechnologies: ["Flutter", "Dart", "SQLite", "Bloc", "Firebase"],
    links: [
      { iconSrc: '/icons/github.svg', alt: 'GitHub', url: "https://github.com/dadixCod/mymib-readme" },
    ],
    durations: "1 month",
    role: "Full Stack Mobile Developer",
    platforms: ["iOS", "Android"],
    year: "2025",
    keyFeatures: [
      "Effective Analytics",
      "Google Authentication",
      "Custom Reports",
      "Premium Features",
    ],
    thumbnail: "/images/mymib/MyMib_Thumbnail.png",
    screenshots: [
      "/images/mymib/MyMib_Thumbnail.png",
      "/images/mymib/SignUpLogIn.png",
      "/images/mymib/HomeStat.png",
      "/images/mymib/Categories.png",
    ],
  },
]
