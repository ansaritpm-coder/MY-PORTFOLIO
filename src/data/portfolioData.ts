import { SkillItem, ProjectItem, SceneMeta, ServiceItem, FaqItem } from '../types';

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    name: 'WAR INTRODUCTION',
    title: 'THE FRONTLINE',
    subtitle: 'BATTLEFIELD RECONNAISSANCE',
    codeword: 'ALPHA-01',
  },
  {
    id: 2,
    name: 'DEGREE REVEAL',
    title: 'BALLISTIC TRAJECTORY',
    subtitle: 'ACADEMIC EXCELLENCE',
    codeword: 'BRAVO-02',
  },
  {
    id: 3,
    name: 'FULL STACK DEVELOPER',
    title: 'GROUND ZERO',
    subtitle: 'CORE ARCHITECTURE & SYSTEMS',
    codeword: 'CHARLIE-03',
  },
  {
    id: 4,
    name: 'ZARAXDIGITAL CEO',
    title: 'BLAST ZONE IMPACT',
    subtitle: 'EXECUTIVE LEADERSHIP',
    codeword: 'DELTA-04',
  },
  {
    id: 5,
    name: 'IDENTITY REVEAL',
    title: 'OFFICER IN FOCUS',
    subtitle: 'THAMEEMUL ANSARI',
    codeword: 'ECHO-05',
  },
  {
    id: 6,
    name: 'TECHNICAL ARSENAL',
    title: 'AIR SUPERIORITY',
    subtitle: 'FULL STACK CAPABILITIES',
    codeword: 'FOXTROT-06',
  },
];

export const SKILLS_CATEGORIES: {
  id: 'languages' | 'frameworks' | 'databases' | 'tools';
  name: string;
  badge: string;
  skills: SkillItem[];
}[] = [
  {
    id: 'languages',
    name: 'PROGRAMMING LANGUAGES',
    badge: 'CORE COMPILERS',
    skills: [
      { name: 'Python', category: 'languages', level: 95, tagline: 'AI, Automation, Backend & Scripting' },
      { name: 'JavaScript', category: 'languages', level: 92, tagline: 'Modern ESNext, Full Stack & Web Standards' },
      { name: 'TypeScript', category: 'languages', level: 90, tagline: 'Strict Type-Safe Systems & Architecture' },
      { name: 'Java', category: 'languages', level: 85, tagline: 'Object-Oriented Enterprise Systems' },
      { name: 'C', category: 'languages', level: 88, tagline: 'Low-Level Memory & Algorithm Mastery' },
    ],
  },
  {
    id: 'frameworks',
    name: 'FRAMEWORKS & BACKEND',
    badge: 'SERVER-SIDE ARSENAL',
    skills: [
      { name: 'FastAPI', category: 'frameworks', level: 94, tagline: 'High-Performance Asynchronous Python APIs' },
      { name: 'Flask', category: 'frameworks', level: 88, tagline: 'Microservices & Lightweight Endpoints' },
      { name: 'Node.js', category: 'frameworks', level: 92, tagline: 'Event-Driven High-Concurrency Engines' },
      { name: 'Express', category: 'frameworks', level: 90, tagline: 'RESTful Middleware Routing Architectures' },
    ],
  },
  {
    id: 'databases',
    name: 'DATABASES & STORAGE',
    badge: 'PERSISTENCE MATRIX',
    skills: [
      { name: 'MongoDB Atlas', category: 'databases', level: 92, tagline: 'Scalable NoSQL Document Store & Aggregations' },
      { name: 'Firebase Firestore', category: 'databases', level: 90, tagline: 'Realtime Cloud Databases & Rules' },
      { name: 'MySQL', category: 'databases', level: 88, tagline: 'Relational ACID Transactions & Queries' },
      { name: 'SQLite', category: 'databases', level: 86, tagline: 'Lightweight Serverless Local Engines' },
    ],
  },
  {
    id: 'tools',
    name: 'TOOLS, CLOUD & DEVOPS',
    badge: 'TACTICAL DEPLOYMENT',
    skills: [
      { name: 'Git', category: 'tools', level: 95, tagline: 'Version Control, Branching & Merges' },
      { name: 'GitHub', category: 'tools', level: 94, tagline: 'CI/CD Actions, Collab & Repositories' },
      { name: 'Vercel', category: 'tools', level: 92, tagline: 'Global Edge Cloud Deployment & Optimization' },
      { name: 'Cloudflare Tunnels', category: 'tools', level: 90, tagline: 'Zero-Trust Secure Ingress Routing' },
      { name: 'AWS Rekognition', category: 'tools', level: 88, tagline: 'Computer Vision & Deep Learning Face Indexing' },
      { name: 'Cloudinary', category: 'tools', level: 91, tagline: 'High-Performance CDN Digital Asset Management' },
      { name: 'VS Code', category: 'tools', level: 98, tagline: 'Mastery of Advanced IDE Workflows' },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'weathergpt',
    title: 'WeatherGPT',
    badge: 'SMART INDIA HACKATHON 2026 — TEAM BLACKCAPS',
    category: 'AI & Geo-Intelligence',
    description:
      'AI-powered next-generation weather prediction, real-time climate monitoring, and automated disaster alert intelligence platform engineered for rapid tactical emergency response.',
    technologies: ['FastAPI', 'Groq LLM', 'Open-Meteo API', 'Leaflet Mapping', 'Python', 'TailwindCSS'],
    features: [
      'Real-time hyper-local meteorological telemetry and storm trajectory tracking',
      'Groq LLM-powered natural language situational assessment and instant safety briefings',
      'Interactive radar map layers with high-resolution precipitation and wind-shear displays',
      'Automated disaster broadcast notifications built for municipal defense and rescue teams',
    ],
    challenge:
      'Emergency teams and citizens need rapid, plain-language storm and flood risk briefings rather than raw meteorological tables.',
    architecture:
      'FastAPI backend aggregating Open-Meteo telemetry, Groq LLM synthesis for instant alerts, and interactive Leaflet radar overlays.',
    outcome:
      'Built for Smart India Hackathon 2026 (Team Blackcaps) with real-time hyper-local forecasting and automated alert generation.',
    githubUrl: 'https://github.com/ansaritpm-coder',
    featured: true,
  },
  {
    id: 'aysha-tea-stall-pos',
    title: 'Aysha Tea Stall POS Billing App',
    badge: 'COMMERCIAL REALTIME POS',
    category: 'Web Application & Realtime Cloud',
    description:
      'Ultra-fast, touch-optimized point-of-sale billing and inventory tracking web application engineered for zero-latency retail operations in high-turnover hospitality environments.',
    technologies: ['Firebase Firestore', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Vercel Deployment'],
    features: [
      'Sub-second invoice generation and thermal receipt printing interface',
      'Firebase Firestore realtime sync providing live multi-counter tally and daily sales reconciliation',
      'Offline-tolerant caching for zero downtime during network fluctuations',
      'Instant sales analytics, top-selling beverage analytics, and daily cash-drawer reporting',
    ],
    challenge:
      'High-volume retail counters needed instant touch billing, thermal receipt output, and live multi-counter daily sales tracking without expensive desktop POS hardware.',
    architecture:
      'Browser-based PWA deployed on Vercel with Firebase Firestore real-time sync, offline persistence, and one-tap invoice tallying.',
    outcome:
      'Deployed for daily retail counter operations with sub-second checkout flow and automated cash-drawer reconciliation.',
    githubUrl: 'https://github.com/ansaritpm-coder',
    featured: true,
  },
  {
    id: 'zaraxdigital-client-portfolio',
    title: 'Zarax Digital Client Builds & 30-Day Code Challenge',
    badge: 'EXECUTIVE PORTFOLIO & LABS',
    category: 'Agency Solutions & Daily Builds',
    description:
      'A comprehensive showcase of commercial client deliverables, high-converting digital storefronts, custom business automations, and 30 consecutive days of production-grade software builds.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Node.js', 'Tailwind CSS', 'Cloudflare Tunnels'],
    features: [
      '30 production-ready applications engineered consecutively across 30 days of intensive coding',
      'Custom bespoke client portals with dynamic booking systems, inventory workflows, and payment integration',
      'Hardened Cloudflare Tunnel reverse proxies for local hardware to cloud production bridges',
      'Full lifecycle development from brand identity at ZaraxDigital to production deployment',
    ],
    challenge:
      'Small businesses and startups needed tailored booking portals, inventory automation, and local-to-cloud bridges that generic no-code templates could not support.',
    architecture:
      'Modular React/TypeScript frontends paired with Node.js/FastAPI backends, MongoDB/Firestore persistence, and Cloudflare Tunnel ingress.',
    outcome:
      'Delivered 30+ consecutive builds and production client systems spanning booking flows, retail dashboards, and automated web workflows.',
    githubUrl: 'https://github.com/ansaritpm-coder',
    featured: true,
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'custom-web-app-development',
    title: 'Custom Web Application Development',
    badge: 'FULL-STACK ENGINEERING',
    description:
      'End-to-end SaaS MVPs, admin dashboards, and tailored business portals engineered with React, Next.js, TypeScript, Node.js, and Python.',
    deliverables: [
      'Responsive UI/UX architecture & role-based authentication (RBAC)',
      'REST/FastAPI/Node.js backend APIs with PostgreSQL, MongoDB, or Firestore',
      '100% source code ownership and cloud deployment on Vercel/AWS',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'FastAPI'],
  },
  {
    id: 'pos-billing-systems',
    title: 'POS & Retail Billing Web Apps',
    badge: 'COMMERCIAL SYSTEMS',
    description:
      'High-speed, touch-friendly point-of-sale billing, thermal receipt printing, inventory tracking, and real-time multi-counter sales reporting.',
    deliverables: [
      'Sub-second checkout UI with offline-tolerant local caching',
      'Real-time cloud synchronization and daily cash-drawer analytics',
      'Custom tax, GST/invoice formatting, and hardware bridge workflows',
    ],
    stack: ['JavaScript', 'Firebase Firestore', 'Node.js', 'PWA', 'Vercel'],
  },
  {
    id: 'event-booking-platforms',
    title: 'Event Booking & Scheduling Platforms',
    badge: 'BOOKING WORKFLOWS',
    description:
      'Custom reservation portals, slot management, automated WhatsApp/email confirmations, and integrated online payment flows.',
    deliverables: [
      'Real-time availability calendar and multi-tier ticket/slot booking',
      'Automated invoice generation and WhatsApp/email notification hooks',
      'Organizer admin panel with attendee check-in and exportable reports',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Payment APIs'],
  },
  {
    id: 'ai-api-integrations',
    title: 'AI Workflows & API Integrations',
    badge: 'AUTOMATION & AI',
    description:
      'Production integration of LLMs, custom webhooks, Cloudflare Tunnels, and third-party services into existing web applications.',
    deliverables: [
      'LLM assistants, automated briefings, and structured data pipelines',
      'Secure reverse-proxy bridges from local devices to cloud apps',
      'Performance tuning, technical SEO foundations, and security hardening',
    ],
    stack: ['Python', 'FastAPI', 'Groq / LLM APIs', 'Cloudflare Tunnels', 'AWS'],
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: 'How long does it take to build a custom web app MVP?',
    answer:
      'Focused MVPs, booking portals, or POS billing web apps typically launch in 2 to 6 weeks depending on integrations, user roles, and dashboard complexity. Every project runs in clear weekly milestones.',
  },
  {
    question: 'Which tech stack does Zarax Digital use for custom web development?',
    answer:
      'Frontends are built with React, Next.js, TypeScript, and Tailwind CSS. Backends use Node.js/Express or Python (FastAPI/Flask) paired with MongoDB Atlas, Firebase Firestore, MySQL, or SQLite.',
  },
  {
    question: 'Do I receive full source code and IP ownership?',
    answer:
      'Yes. Clients receive complete GitHub repository access, deployment configuration, and 100% intellectual property ownership upon completion.',
  },
  {
    question: 'Can you build custom POS billing or event booking systems with payment integration?',
    answer:
      'Yes. Zarax Digital builds bespoke retail POS billing systems (like the Aysha Tea Stall POS app with real-time sync and offline resilience) as well as custom event booking portals with automated notifications and payment gateways.',
  },
  {
    question: 'How do we start a project or request a quote?',
    answer:
      'Use the Contact form below, message directly on WhatsApp (+91 63830 38726), or email zaraxdigital@gmail.com with your project goals, core features, and target timeline.',
  },
];

export const PROFILE_INFO = {
  name: 'THAMEEMUL ANSARI',
  title: 'FULL STACK DEVELOPER | FOUNDER & CEO – ZARAXDIGITAL',
  degree: 'B.E. COMPUTER SCIENCE AND ENGINEERING',
  college: 'Arunachala HiTech Engineering College',
  company: 'ZaraxDigital',
  role: 'Founder & CEO',
  bio: 'Computer Science and Engineering student, tactical full-stack software engineer, and Founder & CEO of ZaraxDigital. Passionate about building mission-critical web applications, high-performance distributed architectures, and immersive interactive digital experiences.',
  emails: ['ansaritpm23@gmail.com', 'zaraxdigital@gmail.com'],
  whatsappNumber: '+916383038726', // Connected WhatsApp number: 6383038726
  github: 'https://github.com/ansaritpm-coder',
  linkedin: 'https://www.linkedin.com/in/thameemul-ansari-530044354',
  instagram: 'https://instagram.com/zarax_digital',
  location: 'Tamil Nadu, India',
  status: 'ACTIVE ON CALL // READY FOR MISSION',
};
