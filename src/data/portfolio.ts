export interface NavItem {
  num: string
  label: string
  href: string
  id: string
}

export interface ExperienceItem {
  index: string
  period: string
  location: string
  role: string
  company: string
  bullets: string[]
}

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Android'
  | 'Database'
  | 'Cloud & AI'
  | 'Tools'
  | 'Fundamentals'

export interface SkillCard {
  index: string
  category: Exclude<SkillCategory, 'All'>
  title: string
  summary: string
  items: string[]
}

export interface ProjectItem {
  index: string
  category: string
  title: string
  subtitle: string
  description: string
  stack: string[]
  github: string
  accent: 'crimson' | 'ice'
}

export interface EducationItem {
  period: string
  location: string
  degree: string
  institution: string
  coursework: string
}

export interface CertificationItem {
  index: string
  title: string
  issuer: string
  badge: string
}

export interface SocialLinkItem {
  label: string
  handle: string
  href: string
  kind: 'github' | 'linkedin' | 'x' | 'instagram' | 'snapchat' | 'email'
}

export const NAV_ITEMS: NavItem[] = [
  { num: '01', label: 'Home', href: '#home', id: 'home' },
  { num: '02', label: 'About', href: '#about', id: 'about' },
  { num: '03', label: 'Experience', href: '#experience', id: 'experience' },
  { num: '04', label: 'Skills', href: '#skills', id: 'skills' },
  { num: '05', label: 'Projects', href: '#projects', id: 'projects' },
  { num: '06', label: 'Education', href: '#education', id: 'education' },
  { num: '07', label: 'Contact', href: '#contact', id: 'contact' },
]

export const QUICK_FACTS = [
  { label: 'EDUCATION', value: 'B.Tech Electronics & CS' },
  { label: 'DEVELOPMENT', value: 'Java Full-Stack & MERN' },
  { label: 'MOBILE', value: 'Native Android (Java)' },
  { label: 'CLOUD & AI', value: 'OCI GenAI & LLMs' },
  { label: 'LOCATION', value: 'Mumbai / Nashik, IN' },
]

export const ABOUT_PILLARS = [
  {
    eyebrow: '01 / WHAT I WORK WITH',
    title: 'Applications, end to end.',
    body: 'From responsive React interfaces and native Android screens to Spring Boot and Node.js REST APIs backed by MySQL, MongoDB, and Firebase.',
  },
  {
    eyebrow: '02 / WHAT INTERESTS ME',
    title: 'Intelligent, verifiable systems.',
    body: 'Building practical AI workflows—conversational lead-capture bots, multi-LLM coding assistants, and SHA-256 + Solidity media verification.',
  },
  {
    eyebrow: '03 / MY APPROACH',
    title: 'Understand, build, refine.',
    body: 'Start with strong OOP and data-structure fundamentals, integrate clean API contracts, and ship measurable improvements through real iteration.',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    period: 'DEC 2025 — JAN 2026',
    location: 'NAVI MUMBAI',
    role: 'AI Chatbot Development Intern',
    company: 'Trinetrini Quantum Pvt Ltd',
    bullets: [
      'Built AI chatbots using Zoho SalesIQ to automate customer interactions and support workflows.',
      'Designed optimized conversation flows improving user engagement from visitor analytics insights.',
      'Integrated chatbot pipelines with CRM systems to capture, manage, and track qualified user leads.',
      'Reduced manual support workload through automated real-time response systems.',
    ],
  },
  {
    index: '02',
    period: 'APR 2023 — JUN 2023',
    location: 'NASHIK, INDIA',
    role: 'Android Development Intern',
    company: 'InnovationsHub Services Pvt Ltd',
    bullets: [
      'Developed native Android applications using Java and XML with clean, scalable screen architecture.',
      'Implemented Firebase Authentication and Realtime Database for secure user and data management.',
      'Built responsive UI components and multi-activity navigation flows for smooth mobile usability.',
    ],
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Android',
  'Database',
  'Cloud & AI',
  'Tools',
  'Fundamentals',
]

export const SKILL_CARDS: SkillCard[] = [
  {
    index: '01',
    category: 'Programming',
    title: 'Programming Languages',
    summary: 'Core languages used across backend services, web apps, Android, and problem solving.',
    items: ['Java', 'JavaScript', 'Python', 'C++', 'SQL'],
  },
  {
    index: '02',
    category: 'Frontend',
    title: 'Frontend Technologies',
    summary: 'Component-driven interfaces, responsive layouts, and modern interactive web UIs.',
    items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Vite'],
  },
  {
    index: '03',
    category: 'Backend',
    title: 'Backend & APIs',
    summary: 'Scalable server-side architectures, RESTful services, and real-time API orchestration.',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'MVC Architecture', 'Authentication'],
  },
  {
    index: '04',
    category: 'Android',
    title: 'Android Development',
    summary: 'Native mobile development with structured activity lifecycles and cloud persistence.',
    items: ['Android Studio', 'Java', 'XML', 'Multi-Activity Navigation', 'Firebase SDK'],
  },
  {
    index: '05',
    category: 'Database',
    title: 'Databases & Persistence',
    summary: 'Relational schemas, document stores, and real-time synchronization engines.',
    items: ['MySQL', 'MongoDB', 'Firebase Realtime DB', 'JDBC'],
  },
  {
    index: '06',
    category: 'Cloud & AI',
    title: 'Cloud, AI & Blockchain',
    summary: 'Cloud platforms, generative AI integrations, automation bots, and on-chain verification.',
    items: ['Oracle Cloud (OCI)', 'Generative AI', 'OpenRouter API', 'Sightengine API', 'Zoho SalesIQ', 'Solidity'],
  },
  {
    index: '07',
    category: 'Tools',
    title: 'Developer Tooling',
    summary: 'Daily workflow tools for version control, API testing, editing, and cloud deployment.',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render'],
  },
  {
    index: '08',
    category: 'Fundamentals',
    title: 'Computer Science Core',
    summary: 'Foundational Java and systems engineering principles applied in every build.',
    items: ['OOP', 'Data Structures & Algorithms', 'Collections Framework', 'Exception Handling', 'Multithreading'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    category: 'AI + Blockchain Verification',
    title: 'Verix AI — Fake Image Detection',
    subtitle: 'Tamper-proof authenticity verification & QR reporting',
    description:
      'Engineered a full-stack system detecting AI-generated media with confidence scoring via Sightengine API, anchored with SHA-256 hashing and Solidity smart contracts for tamper-proof validation and instant QR-based verification reports.',
    stack: ['React', 'Node.js', 'Sightengine API', 'SHA-256', 'Solidity', 'QR Reports', 'Vercel & Render'],
    github: 'https://github.com/premthoke',
    accent: 'crimson',
  },
  {
    index: '02',
    category: 'AI Developer Assistant',
    title: 'CodeWhispererAI',
    subtitle: 'Real-time multi-model coding assistant',
    description:
      'Built a full-stack AI coding assistant using React (Vite) and Node.js integrated with OpenRouter API for dynamic code generation, contextual debugging, model selection, prompt engineering, and asynchronous response streaming.',
    stack: ['React (Vite)', 'Node.js', 'OpenRouter API', 'Async API Handling', 'UI Theming'],
    github: 'https://github.com/premthoke',
    accent: 'ice',
  },
  {
    index: '03',
    category: 'Travel & Geolocation',
    title: 'WonderWise — Tourist Guide App',
    subtitle: 'Location-aware cultural discovery & translation',
    description:
      'Travel discovery companion combining GPS geolocation services with real-time translation APIs to surface hyper-local points of interest and cultural context in a traveler’s preferred language.',
    stack: ['React Native', 'Node.js', 'Maps API', 'Translation API', 'MongoDB'],
    github: 'https://github.com/premthoke',
    accent: 'crimson',
  },
  {
    index: '04',
    category: 'Adaptive EdTech',
    title: 'AI Tutor Platform',
    subtitle: 'Personalized learning with MERN + FastAPI',
    description:
      'Adaptive learning platform pairing a Python FastAPI inference backend with a MERN stack web interface to tailor study difficulty and track learner progress over time.',
    stack: ['React', 'Node.js', 'MongoDB', 'FastAPI', 'Python'],
    github: 'https://github.com/premthoke',
    accent: 'ice',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    period: '2024 — 2027*',
    location: 'MUMBAI, MH',
    degree: 'B.Tech in Electronics & Computer Science',
    institution: 'Vidyalankar Institute of Technology',
    coursework: 'Object-Oriented Programming, Data Structures & Algorithms, Full-Stack Systems, AI & Embedded Computing.',
  },
  {
    period: '2021 — 2024',
    location: 'NASHIK, MH',
    degree: 'Diploma in Information Technology',
    institution: 'K. K. Wagh Polytechnic',
    coursework: 'Java Programming, Database Management Systems, Computer Networks, Native Android Development.',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle University',
    badge: 'OCI GENAI',
  },
  {
    index: '02',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    badge: 'OCI AI',
  },
  {
    index: '03',
    title: 'Cloud Computing Certification',
    issuer: 'SM VITA (C-DAC ACTS Authorized Training Center)',
    badge: 'C-DAC',
  },
  {
    index: '04',
    title: 'Prompt Engineering for Everyone',
    issuer: 'IBM Developer Skills Network / Cognitive Class',
    badge: 'IBM',
  },
]

export const CONTACT_INFO = {
  email: 'premthoke02@gmail.com',
  phone: '+91-7666141935',
  resumePath: '/Prem_Dipak_Thoke_Resume.pdf',
  githubUrl: 'https://github.com/premthoke',
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { label: 'GitHub', handle: 'github.com/premthoke', href: 'https://github.com/premthoke', kind: 'github' },
  { label: 'LinkedIn', handle: 'in/premthoke', href: 'https://linkedin.com/in/premthoke', kind: 'linkedin' },
  { label: 'X / Twitter', handle: '@premthoke11', href: 'https://x.com/premthoke11', kind: 'x' },
  { label: 'Instagram', handle: '@_prem_thoke', href: 'https://instagram.com/_prem_thoke', kind: 'instagram' },
  { label: 'Snapchat', handle: 'premm_x7', href: 'https://snapchat.com/add/premm_x7', kind: 'snapchat' },
  { label: 'Email', handle: 'premthoke02@gmail.com', href: 'mailto:premthoke02@gmail.com', kind: 'email' },
]
