export type ProjectCategory =
  | 'All'
  | 'Featured'
  | 'AI & ML'
  | 'Web & Full-Stack'
  | 'Cybersecurity'
  | 'Games';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  year: string;
  badge: string;
  accent: string;
  surface: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  featured: boolean;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  metrics: ProjectMetric[];
  githubUrl: string;
  liveUrl?: string;
  artwork:
    | 'fireguard'
    | 'neopaila'
    | 'kyber'
    | 'healthguard'
    | 'asl'
    | 'studyhub'
    | 'visioniq'
    | 'echo';
}

export interface Capability {
  id: string;
  index: string;
  title: string;
  highlight: string;
  description: string;
  bullets: string[];
  accent: string;
  bg: string;
  tag: string;
  filterTarget: ProjectCategory;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  location: string;
  type: 'experience' | 'education';
  accent: string;
  bullets: string[];
}

export const PROFILE = {
  name: 'Rohan Timalsina',
  firstName: 'Rohan',
  handle: '@rohan2621',
  location: 'Kathmandu, Nepal',
  coords: '27.7172° N, 85.3240° E',
  email: 'timalsianarohan9@gmail.com',
  phone: '+977 9745618788',
  github: 'https://github.com/rohan2621',
  linkedin: 'https://linkedin.com/in/rohan2621',
  dorahacks: 'https://dorahacks.io/u/u_3365fb401957e7',
  neopailaLive: 'https://neopaila.vercel.app/',
  availability: 'Open to hackathons, research & collabs',
  bio: "I'm a Computer Science student, aspiring pentester, and cybersecurity enthusiast from Kathmandu, Nepal, working across AI/ML, full-stack web development, and offensive security. I love turning technical ideas into real tools that actually matter — from wildfire early-warning platforms to encrypted chat and cultural heritage preservation.",
  avatarUrl: 'https://avatars.githubusercontent.com/u/206185019?v=4',
};

export const MARQUEE_ITEMS_TOP = [
  'NCIT TECH FEST 2026 WINNER',
  'FIREGUARD NEXUS',
  'ASPIRING PENTESTER',
  'CYBERSECURITY',
  'NEOPAILA FOUNDER',
  'HEALTHGUARD AI',
  'ASL BRIDGE',
  'KATHMANDU, NEPAL',
];

export const MARQUEE_ITEMS_BOTTOM = [
  'PYTHON • TYPESCRIPT • C++',
  'REACT • FASTAPI • NODE.JS',
  'TENSORFLOW • PYTORCH • XGBOOST',
  'CYBERSECURITY & PENTESTING',
  'POSTGRESQL • POSTGIS • MONGODB',
  'GODOT • GDSCRIPT',
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'ai-intel',
    index: '01',
    title: 'AI & Satellite',
    highlight: 'Intelligence',
    description:
      'From real-time wildfire detection and spread simulation across Nepal to medical X-ray CNNs and offline sign-language recognition.',
    bullets: [
      'YOLOv8, CNNs, XGBoost & ONNX CPU inference',
      'Explainable 0–100 risk scoring & geospatial simulation',
      'MediaPipe real-time hand, pose & face landmark pipelines',
    ],
    accent: '#FFD93B',
    bg: '#1E0E45',
    tag: 'AI / ML SYSTEMS',
    filterTarget: 'AI & ML',
  },
  {
    id: 'fullstack',
    index: '02',
    title: 'Full-Stack Web',
    highlight: 'Products',
    description:
      'Fast, expressive interfaces backed by resilient APIs, live WebSockets, and spatial databases built to ship under hackathon deadlines.',
    bullets: [
      'React, TypeScript, Vite, Tailwind & Framer Motion',
      'FastAPI, Node.js, Express, ASP.NET Core & Flask',
      'PostGIS, PostgreSQL, Supabase, Redis & MongoDB',
    ],
    accent: '#FF4D9D',
    bg: '#2A0F3B',
    tag: 'WEB & BACKEND',
    filterTarget: 'Web & Full-Stack',
  },
  {
    id: 'security',
    index: '03',
    title: 'Cybersecurity &',
    highlight: 'Pentesting',
    description:
      'Aspiring pentester focused on securing web apps, analyzing vulnerabilities, and building encrypted communication systems from the ground up.',
    bullets: [
      'Aspiring penetration tester & offensive security learner',
      'End-to-end encrypted real-time web chat protocols',
      'Co-authored security documentation and research paper',
    ],
    accent: '#35E8C8',
    bg: '#0D2631',
    tag: 'OFFENSIVE SECURITY',
    filterTarget: 'Cybersecurity',
  },
  {
    id: 'games',
    index: '04',
    title: 'Creative Tech &',
    highlight: 'Games',
    description:
      'Playful experiments that keep code joyful: 2D puzzle-adventure games in Godot, interactive storytelling, and heritage platforms.',
    bullets: [
      'Godot & GDScript gameplay prototypes (ECHO)',
      'Cultural storytelling UX at NeoPaila',
      'Tactile motion design & interactive browser toys',
    ],
    accent: '#FFD93B',
    bg: '#2A180D',
    tag: 'PLAY & CRAFT',
    filterTarget: 'Games',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'fireguard-nexus',
    title: 'FireGuard Nexus',
    tagline: 'AI wildfire early-warning, risk scoring & spread simulation for Nepal.',
    year: '2026',
    badge: '🏆 BEST IDEA / PITCH · NCIT ’26',
    accent: '#FFD93B',
    surface: '#1F0C38',
    categories: ['Featured', 'AI & ML', 'Web & Full-Stack'],
    featured: true,
    summary:
      'Winner of the Best Idea/Pitch Award at NCIT Tech Fest Hackathon 2026. FireGuard Nexus unifies satellite ingestion, YOLOv8 fire detection, XGBoost risk scoring, cellular-automaton spread simulation, and automated bilingual alerts around one shared incident record streamed live over WebSockets.',
    challenge:
      'Wildfires move faster than human relay chains. Most existing tools isolate one slice — a standalone detector or a static risk map — leaving responders piecing together fragmented data while fires grow.',
    solution:
      'We engineered a single live pipeline across 30+ seeded monitoring sites in Nepal: IoT Arduino Uno sensors + satellite/weather feeds flow into FastAPI, triggering explainable 0–100 risk scores, 48-hour forecasts, cellular-automaton spread simulation, and instant MapLibre/deck.gl command center alerts.',
    highlights: [
      'Won Best Idea/Pitch Award at NCIT Tech Fest Hackathon 2026',
      '30+ seeded Nepal monitoring sites with sensor, satellite & hybrid modes',
      'Shared Incident record streamed over live WebSocket to React command center',
      'YOLOv8 detection + XGBoost risk engine + cellular-automaton spread simulation',
      'Dockerized PostGIS + Redis backend plus laptop demo mode with SMS dry-run alerts',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'YOLOv8', 'XGBoost', 'PostGIS', 'Redis', 'MapLibre', 'WebSockets', 'Docker'],
    metrics: [
      { label: 'Award', value: 'Best Pitch ’26' },
      { label: 'Monitoring Sites', value: '30+ Nepal' },
      { label: 'Forecast Window', value: '48 hrs' },
      { label: 'Risk Scale', value: '0–100' },
    ],
    githubUrl: 'https://github.com/rohan2621/fireguard_nexus',
    artwork: 'fireguard',
  },
  {
    id: 'neopaila',
    title: 'NeoPaila',
    tagline: 'Youth-led cultural storytelling platform preserving Nepal’s heritage.',
    year: '2025–Now',
    badge: '🏔️ FOUNDER & LIVE PRODUCT',
    accent: '#FF4D9D',
    surface: '#2B0E2E',
    categories: ['Featured', 'Web & Full-Stack'],
    featured: true,
    summary:
      'Founded and built NeoPaila to keep Nepal’s stories, rituals, and historic places alive for a new generation through modern, accessible web storytelling.',
    challenge:
      'Rich oral histories, local rituals, and lesser-known heritage sites across Nepal are rarely documented in formats that young digital-native readers actually enjoy exploring.',
    solution:
      'Designed and shipped a warm, youth-led web platform combining curated narratives, visual cultural archives, and place-based storytelling so anyone can explore Nepal’s living heritage.',
    highlights: [
      'Founded the initiative and lead ongoing web development (July 2025 – Present)',
      'Curates stories, rituals, and heritage places across Nepal',
      'Live deployed web experience accessible worldwide on Vercel',
      'Built to bridge modern digital product craft with cultural preservation',
    ],
    stack: ['JavaScript', 'React', 'HTML/CSS', 'Vercel', 'Editorial UX'],
    metrics: [
      { label: 'Role', value: 'Founder & Dev' },
      { label: 'Status', value: 'Live' },
      { label: 'Focus', value: 'Heritage' },
      { label: 'Origin', value: 'Nepal 🇳🇵' },
    ],
    githubUrl: 'https://github.com/rohan2621/Neopaila-',
    liveUrl: 'https://neopaila.vercel.app/',
    artwork: 'neopaila',
  },
  {
    id: 'secure-chat',
    title: 'Secure Web Chat',
    tagline: 'End-to-end encrypted chat powered by Kyber post-quantum cryptography.',
    year: '2025',
    badge: '🔐 PQC RESEARCH · UUNCHAI',
    accent: '#35E8C8',
    surface: '#0C2530',
    categories: ['Featured', 'Cybersecurity', 'Web & Full-Stack'],
    featured: true,
    summary:
      'Built during the Uunchai (उचाइँ) Nepal × USA collaboration on the Cryptography & Mathematics track — an end-to-end encrypted chat platform leveraging Kyber post-quantum cryptography, accompanied by technical docs and a co-authored research paper.',
    challenge:
      'Classical public-key cryptography is vulnerable to future quantum attacks ("harvest now, decrypt later"). Building practical messaging that resists quantum adversaries requires careful math and clean engineering.',
    solution:
      'Collaborated with international mentors and peers to integrate Kyber post-quantum key encapsulation into a real-time web chat flow, while documenting the math and co-authoring a research paper.',
    highlights: [
      'January – August 2025 virtual Nepal/USA research collaboration',
      'Implemented Kyber post-quantum key exchange for E2EE chat',
      'Worked directly on the Cryptography & Mathematics track',
      'Co-authored technical documentation and a formal research paper',
    ],
    stack: ['Kyber PQC', 'Cryptography', 'JavaScript', 'Node.js', 'WebSockets', 'Research'],
    metrics: [
      { label: 'Program', value: 'Uunchai' },
      { label: 'Track', value: 'Crypto & Math' },
      { label: 'Output', value: 'Paper + App' },
      { label: 'Collab', value: 'Nepal × USA' },
    ],
    githubUrl: 'https://github.com/rohan2621/Chat-WebApp',
    artwork: 'kyber',
  },
  {
    id: 'healthguard-ai',
    title: 'HealthGuard AI',
    tagline: 'Dual ML screening for heart disease risk & X-ray pneumonia detection.',
    year: '2025',
    badge: '🩺 KU CODEWARE HACKATHON',
    accent: '#FFD93B',
    surface: '#1F1238',
    categories: ['Featured', 'AI & ML', 'Web & Full-Stack'],
    featured: true,
    summary:
      'Built at the Codeware Hackathon at Kathmandu University. A full-stack AI app delivering instant risk screening through two models: an XGBoost heart-disease classifier and a CNN chest X-ray pneumonia detector.',
    challenge:
      'Many people lack quick access to preliminary screening or don’t recognize early warning signs before conditions become serious.',
    solution:
      'Combined structured clinical inputs (age, blood pressure, cholesterol) with chest X-ray uploads inside one approachable web interface, returning clear Low/Medium/High risk levels and confidence scores in seconds.',
    highlights: [
      'Heart Disease Model (XGBoost): ~84% accuracy, 0.87 AUC score',
      'Pneumonia X-Ray Model (CNN): ~73% accuracy, ~0.90 F1 score',
      'Returns intuitive risk tiers alongside model confidence percentages',
      'Shipped end-to-end during Codeware Hackathon, Kathmandu University',
    ],
    stack: ['Python', 'TypeScript', 'XGBoost', 'TensorFlow', 'Keras', 'CNN', 'Streamlit', 'React'],
    metrics: [
      { label: 'Heart AUC', value: '0.87' },
      { label: 'Heart Acc', value: '~84%' },
      { label: 'X-Ray F1', value: '~0.90' },
      { label: 'Venue', value: 'KU Codeware' },
    ],
    githubUrl: 'https://github.com/rohan2621/health_risk_predictor_huzzless',
    artwork: 'healthguard',
  },
  {
    id: 'asl-bridge',
    title: 'ASL Bridge',
    tagline: 'Offline-first AI two-way American Sign Language communication app.',
    year: '2026',
    badge: '🤟 OFFLINE AI · ONNX',
    accent: '#35E8C8',
    surface: '#0F2233',
    categories: ['AI & ML', 'Web & Full-Stack'],
    featured: false,
    summary:
      'A privacy-first, CPU-friendly web app turning webcam sign language into editable text and offline speech — and translating typed English back into verified sign clips and fingerspelling with zero internet required.',
    challenge:
      'Most sign-language recognition tools rely on cloud APIs, heavy GPUs, or drop frames under real-world lighting, making everyday accessibility unreliable.',
    solution:
      'Streamed webcam frames over localhost WebSocket into MediaPipe Tasks (Hand, Pose & Face landmarkers) with wrist-centered palm-scale normalization and ONNX Runtime CPU classification.',
    highlights: [
      'Recognizes 36 static handshapes (0–9, A–Z) + 25 dynamic everyday word signs',
      'EMA temporal smoothing, dwell-progress hold & anti-repeat cooldown',
      'Offline speech via local OS SpeechSynthesis voices',
      'Text-to-ASL playback with 40 verified WLASL clips + 26 manual alphabet fallbacks',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'MediaPipe', 'ONNX Runtime', 'WebSockets', 'Tailwind'],
    metrics: [
      { label: 'Static Signs', value: '36 (0–9, A–Z)' },
      { label: 'Dynamic Words', value: '25 Signs' },
      { label: 'WLASL Clips', value: '40 Local' },
      { label: 'Cloud Needed', value: '0%' },
    ],
    githubUrl: 'https://github.com/rohan2621/hand_ges',
    artwork: 'asl',
  },
  {
    id: 'studyhub',
    title: 'StudyHub',
    tagline: 'Monorepo student learning ecosystem across web, API & mobile.',
    year: '2026',
    badge: '🎓 FULL MONOREPO',
    accent: '#FF4D9D',
    surface: '#2A1436',
    categories: ['Web & Full-Stack'],
    featured: false,
    summary:
      'A neo-brutalist cross-platform learning hub uniting curated notes, topper insights, past exam papers, and homework help across a React portal, ASP.NET Core 8 API, and React Native mobile app.',
    challenge:
      'Students juggle scattered PDFs, group-chat notes, and past papers across phones and laptops with no unified study workflow.',
    solution:
      'Architected a clean monorepo with TanStack Router + Zustand on the web, JWT/RBAC ASP.NET Core backend with EF Core, and an Expo mobile app for cross-device sync.',
    highlights: [
      'React 18 + Vite neo-brutalist SaaS web portal',
      'ASP.NET Core 8 Web API with JWT & role-based access control',
      'React Native + Expo mobile app with offline viewing support',
      'Admin dashboard, version management & secure file streaming',
    ],
    stack: ['React', 'TypeScript', 'TanStack Router', 'Zustand', 'ASP.NET Core 8', 'React Native', 'Expo'],
    metrics: [
      { label: 'Platforms', value: 'Web + Mobile' },
      { label: 'Backend', value: '.NET 8 API' },
      { label: 'Auth', value: 'JWT + RBAC' },
      { label: 'Style', value: 'Neo-Brutal' },
    ],
    githubUrl: 'https://github.com/rohan2621/studyhub',
    artwork: 'studyhub',
  },
  {
    id: 'visioniq-backend',
    title: 'VisionIQ Backend',
    tagline: 'Typed health-tracking REST API with Supabase & PostgreSQL.',
    year: '2026',
    badge: '⚡ TYPESCRIPT API',
    accent: '#5B21FF',
    surface: '#161133',
    categories: ['Web & Full-Stack'],
    featured: false,
    summary:
      'Production-minded backend powering the VisionIQ mobile application — handling user authentication, symptom logging, family medical history, and appointment scheduling.',
    challenge:
      'Sensitive mobile health workflows demand structured schemas, dependable authentication, and maintainable TypeScript service boundaries.',
    solution:
      'Built a clean Node.js + Express + TypeScript backend backed by Supabase and PostgreSQL with clear modular routing for clinical logging features.',
    highlights: [
      'Typed Node.js & Express REST API architecture',
      'Supabase + PostgreSQL relational data modeling',
      'Modules for authentication, symptom logs, family history & appointments',
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'Supabase', 'PostgreSQL'],
    metrics: [
      { label: 'Runtime', value: 'Node + TS' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'BaaS', value: 'Supabase' },
      { label: 'Stars', value: '★ Featured' },
    ],
    githubUrl: 'https://github.com/rohan2621/visioniq-backend',
    artwork: 'visioniq',
  },
  {
    id: 'echo-game',
    title: 'ECHO',
    tagline: 'Cozy 2D Godot adventure blending farming & action-replay echoes.',
    year: '2026',
    badge: '👾 GODOT / GDSCRIPT',
    accent: '#FFD93B',
    surface: '#1B2014',
    categories: ['Games'],
    featured: false,
    summary:
      'An indie 2D game built in Godot exploring cozy world-building — plant crops, traverse changing day/night cycles, meet characters, and experiment with ghost-copy replay mechanics.',
    challenge:
      'Balancing relaxing progression loops with memorable interactive mechanics while learning Godot scene architecture from scratch.',
    solution:
      'Crafted modular GDScript systems for crop growth, day-night lighting transitions, resource loops, and action-recording ghost prototypes.',
    highlights: [
      'Built natively in Godot Engine with GDScript',
      'Dynamic day/night cycle and world exploration',
      'Crop planting, watering, harvest & economy loop',
      'Action-recording ghost-copy prototype mechanics',
    ],
    stack: ['Godot', 'GDScript', '2D Game Design', 'Pixel/Vector Art'],
    metrics: [
      { label: 'Engine', value: 'Godot 4' },
      { label: 'Language', value: 'GDScript' },
      { label: 'Genre', value: '2D Adventure' },
      { label: 'Status', value: 'WIP Indie' },
    ],
    githubUrl: 'https://github.com/rohan2621/echo_game',
    artwork: 'echo',
  },
];

export const EXPERIENCE_AND_EDUCATION: ExperienceItem[] = [
  {
    id: 'neopaila-role',
    role: 'Founder & Web Developer',
    org: 'NeoPaila — Cultural Storytelling Platform',
    period: 'July 2025 – Present',
    location: 'Kathmandu, Nepal',
    type: 'experience',
    accent: '#FF4D9D',
    bullets: [
      'Founded a youth-led digital platform preserving Nepal’s heritage through stories, rituals, and places.',
      'Design, build, and maintain the full web experience deployed live on Vercel.',
    ],
  },
  {
    id: 'uunchai-role',
    role: 'Coding Team Member (Cryptography & Math Track)',
    org: 'Uunchai (उचाइँ) — Nepal × USA Collaboration',
    period: 'Jan 2025 – Aug 2025',
    location: 'Virtual',
    type: 'experience',
    accent: '#35E8C8',
    bullets: [
      'Contributed to an end-to-end encrypted web chat application using Kyber post-quantum cryptography.',
      'Collaborated with international mentors and peers across cryptography & mathematics.',
      'Co-authored technical documentation and a research paper on the project.',
    ],
  },
  {
    id: 'st-xavier',
    role: 'Computer Science',
    org: "St. Xavier's School",
    period: '2025 – Present',
    location: 'Kathmandu, Nepal',
    type: 'education',
    accent: '#FFD93B',
    bullets: [
      'Building foundations in algorithms, programming, mathematics, and real-world software engineering.',
      'Active hackathon builder representing student innovation across Nepal.',
    ],
  },
  {
    id: 'udemy-ds',
    role: 'Data Science & Cyber Security Bootcamps',
    org: 'Udemy — Complete Python, ML & Security',
    period: 'June 2025 – Present',
    location: 'Self-Paced',
    type: 'education',
    accent: '#5B21FF',
    bullets: [
      'Python, NumPy, Pandas, Flask, and end-to-end data science workflows.',
      'ML: regression, classification, clustering, neural networks & AI fundamentals.',
      'Tools: TensorFlow, PyTorch, OpenCV, NLP (NLTK, spaCy).',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    year: '2026',
    title: 'Best Idea / Pitch Award',
    event: 'NCIT Tech Fest Hackathon 2026',
    detail:
      'Recognized for FireGuard Nexus — combining satellite detection, explainable risk prediction, and spread simulation for faster emergency response.',
    color: '#FFD93B',
    icon: 'trophy' as const,
  },
  {
    year: '2025',
    title: 'Co-Authored Research Paper',
    event: 'Uunchai (Nepal × USA Program)',
    detail:
      'Documented and researched a Kyber post-quantum encrypted web chat application alongside international mentors.',
    color: '#35E8C8',
    icon: 'file' as const,
  },
  {
    year: '2025',
    title: 'Hackathon AI Screening Build',
    event: 'Codeware Hackathon · Kathmandu University',
    detail:
      'Engineered and presented HealthGuard AI — dual XGBoost heart risk and CNN pneumonia detection.',
    color: '#FF4D9D',
    icon: 'sparkles' as const,
  },
];

export interface SkillGroup {
  label: string;
  color: string;
  textColor: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    color: '#FFD93B',
    textColor: '#140B29',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'C', 'SQL', 'GDScript'],
  },
  {
    label: 'Web & Backend',
    color: '#FF4D9D',
    textColor: '#FFFFFF',
    items: ['React', 'Node.js', 'Express', 'FastAPI', 'Flask', 'ASP.NET Core', 'Tailwind CSS', 'WebSockets'],
  },
  {
    label: 'AI / ML & Vision',
    color: '#5B21FF',
    textColor: '#FFFFFF',
    items: ['TensorFlow', 'PyTorch', 'Keras', 'XGBoost', 'OpenCV', 'YOLOv8', 'MediaPipe', 'ONNX Runtime'],
  },
  {
    label: 'Data, DB & Security',
    color: '#35E8C8',
    textColor: '#140B29',
    items: ['Pandas', 'NumPy', 'NLP (spaCy/NLTK)', 'PostgreSQL', 'PostGIS', 'MongoDB', 'Redis', 'Cybersecurity', 'Git', 'Docker'],
  },
];

export const STICKER_PALETTE = [
  { id: 'fire', label: 'FireGuard', bg: '#FFD93B', fg: '#140B29', symbol: '🔥' },
  { id: 'nepal', label: 'KTM', bg: '#FF4D9D', fg: '#FFFFFF', symbol: '🏔️' },
  { id: 'kyber', label: 'PQC-768', bg: '#35E8C8', fg: '#140B29', symbol: '🔐' },
  { id: 'ai', label: 'AI/ML', bg: '#5B21FF', fg: '#FFFFFF', symbol: '🧠' },
  { id: 'award', label: "NCIT '26", bg: '#FFD93B', fg: '#140B29', symbol: '🏆' },
  { id: 'chai', label: 'Chiya', bg: '#FFF5E6', fg: '#140B29', symbol: '☕' },
  { id: 'godot', label: 'ECHO', bg: '#FF4D9D', fg: '#FFFFFF', symbol: '👾' },
  { id: 'ship', label: 'SHIP IT', bg: '#35E8C8', fg: '#140B29', symbol: '🚀' },
  { id: 'star', label: 'ROVE', bg: '#5B21FF', fg: '#FFD93B', symbol: '✦' },
  { id: 'heart', label: 'HERITAGE', bg: '#FFF5E6', fg: '#FF4D9D', symbol: '♥' },
];
