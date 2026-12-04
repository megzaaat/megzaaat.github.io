export const projects = [
  {
    name: 'Fashion Frame AI',
    slug: 'fashion-frame-ai',
    category: '01 / AI & PERSONAL STYLE',
    icon: 'FashionFrameAi',
    theme: 'fashion',
    headline: 'A little intelligence. A lot more possibility.',
    product:
      'A personal styling app with a digital wardrobe, an AI stylist, virtual try-on, and outfit planning for upcoming days and occasions.',
    contribution:
      'Selected project: AI-powered personal styling experiences, bringing wardrobe organization and personalized outfit discovery together.',
    href: 'https://app.fashionframe.ai/',
    tags: ['Conversational AI', 'Digital wardrobe', 'Virtual try-on'],
  },
  {
    name: 'Dahab Zaman Egypt',
    slug: 'dahab-zaman-egypt',
    category: '02 / FINTECH',
    icon: 'DahabZaman',
    theme: 'gold',
    headline: 'From live markets to confident trades.',
    product:
      'A gold trading platform spanning a customer website, operations dashboard, and iOS and Android app.',
    contribution:
      'Delivered the end-to-end platform and built live prices, Market Watch, charts, portfolio views, and buy/sell flows. Integrated Valify eKYC, push notifications, and foreground/background data synchronization.',
    href: 'https://dahabzaman.eg/',
    tags: ['Web & dashboard', 'React Native', 'Valify eKYC'],
  },
  {
    name: 'Skyloov Property Portal',
    slug: 'skyloov-property-portal',
    category: '03 / REAL ESTATE',
    icon: 'Skyloov',
    theme: 'property',
    headline: 'A better way to find a place to belong.',
    product:
      'A real estate marketplace with conversational property discovery and interactive 360° tours.',
    contribution:
      'Led engineering delivery, architecture reviews, and sprint coordination. Automated listing ingestion and indexing from XML and other formats; integrated Sylvia AI search, live chat and tracking, 360° tours, and acquisition and product analytics.',
    href: 'https://www.skyloov.com/',
    tags: ['Engineering leadership', 'AI ingestion', 'Real-time systems'],
    screen: 'skyloov/screen-2.webp',
    gallery: [
      'skyloov/screen-1.webp',
      'skyloov/screen-2.webp',
      'skyloov/screen-3.webp',
    ],
  },
  {
    name: 'Ryalto',
    slug: 'ryalto',
    category: '04 / HEALTHCARE',
    icon: 'Ryalto',
    theme: 'health',
    headline: 'Connecting the people who care for others.',
    product:
      'Communication and shift discovery and booking for healthcare professionals.',
    contribution:
      'Built direct and group messaging, WebRTC voice and video calling, and shift discovery and booking. Integrated Firebase push notifications for alerts and scheduling updates.',
    href: 'https://www.ryaltogroup.com/',
    tags: ['WebRTC', 'Messaging', 'Firebase'],
    screen: 'ryalto/screen-3.png',
    gallery: [
      'ryalto/screen-1.png',
      'ryalto/screen-2.png',
      'ryalto/screen-3.png',
    ],
  },
];
export const roles = [
  {
    company: 'Dahab Zaman Egypt',
    title: 'Senior Software Engineer',
    date: '04/2026 – 10/2026',
    detail: 'Contract · Egypt',
    text: 'Delivered a customer website, operations dashboard, and iOS and Android gold trading app. Built real-time trading features, Valify identity verification, push notifications, and reliable data synchronization.',
  },
  {
    company: 'Skyloov Property Portal',
    title: 'Senior Software Engineer',
    date: '08/2023 – 04/2026',
    detail: 'UAE',
    text: 'Led engineering delivery, architecture decisions, code reviews, and sprint coordination. Automated property data ingestion; integrated Sylvia AI, real-time chat and tracking, 360° tours, AppsFlyer, Cloudflare Zaraz, and Smartlook.',
  },
  {
    company: 'Ryalto',
    title: 'Senior Software Engineer',
    date: '08/2021 – 07/2023',
    detail: 'UK',
    text: 'Built direct and group messaging, WebRTC voice and video calls, and shift discovery and booking for healthcare teams, with Firebase push notifications for alerts and scheduling updates.',
  },
  {
    company: 'Green Code',
    title: 'Software Engineer',
    date: '01/2019 – 07/2021',
    detail: 'KSA',
    text: 'Developed tourism and education systems across websites, dashboards, and mobile apps. Integrated chat, payment gateways, SMS authentication, Firebase, and third-party APIs.',
  },
  {
    company: 'Freelance',
    title: 'React Native Developer',
    date: '01/2018 – 01/2019',
    detail: 'Egypt',
    text: 'Delivered custom iOS and Android apps, from requirements and UI implementation through optimization and release.',
  },
];
export const skills = [
  ['Languages', 'JavaScript, TypeScript, Python, Kotlin, Swift, Dart'],
  ['Web', 'React.js, Next.js, React Hooks, Redux, Zustand, TanStack Query'],
  [
    'Backend & APIs',
    'Node.js, Express.js, Django, FastAPI, REST APIs, GraphQL, Firebase',
  ],
  [
    'Mobile',
    'React Native, iOS (Swift/SwiftUI), Android (Kotlin/Compose), Flutter (Dart)',
  ],
  [
    'AI & Automation',
    'LLM API integration, prompt engineering, conversational AI, AI-powered search and personalized recommendations, automated data ingestion and indexing from XML feeds and other formats. Claude Code, Cursor, GitHub Copilot.',
  ],
  [
    'Engineering',
    'Clean Architecture, SOLID, MVVM, Docker, Kafka, Kubernetes, Elasticsearch, Git, CI/CD, unit testing, Agile/Scrum',
  ],
];

export type Project = (typeof projects)[number];
