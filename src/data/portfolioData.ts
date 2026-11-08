import { SkillItem, ProjectItem, SceneMeta } from '../types';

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
    githubUrl: 'https://github.com/ansaritpm-coder',
    liveUrl: '#',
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
    githubUrl: 'https://github.com/ansaritpm-coder',
    liveUrl: '#',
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
    githubUrl: 'https://github.com/ansaritpm-coder',
    liveUrl: '#',
    featured: true,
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
