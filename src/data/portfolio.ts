export const profile = {
  name: 'Manpreet Singh',
  handle: 'MannuVilasara',
  role: 'Full Stack & Platform Engineer',
  location: 'Punjab, India',
  timezone: 'IST (UTC+5:30)',
  email: 'mannuvilasara@gmail.com',
  github: 'https://github.com/MannuVilasara',
  linkedin: 'https://linkedin.com/in/mannuvilasara',
  twitter: 'https://twitter.com/dev_mannuu',
  education: 'B.Tech in Computer Science and Engineering • Batch 2024–2028',
  certification: 'GitHub Foundations Certification (2025–2028)',
  achievement: 'First Runner-Up — College Hackathon (36h, INR 31,000 prize pool)',
  oss: [
    'Forem — Diagnosed & fixed upstream test regressions',
    'p5.js — Resolved CI workflow & repository automation issues',
    'Linux Desktop — Fixes for Noctalia Shell & plugins',
  ],
  stackDots: ['TypeScript', 'Rust', 'Next.js', 'Go', 'Docker', 'PostgreSQL', 'Redis', 'Linux'],
  skillGroups: [
    { label: 'Frontend', items: ['React 19', 'Next.js', 'Tailwind v4', 'GSAP'] },
    { label: 'Backend', items: ['Node.js', 'Express', 'Rust', 'Go (Gin)', 'Flask', 'Socket.io'] },
    { label: 'Infra & DB', items: ['Docker', 'GitHub Actions', 'PostgreSQL', 'Redis', 'Linux'] },
  ],
};

export const projects = [
  {
    id: '01',
    title: 'ActionScope',
    subtitle: 'GitHub Actions Visualizer',
    category: 'Platform & Infra',
    date: 'May 2026',
    description:
      'Real-time CI/CD workflow observability converting multi-step jobs into interactive waterfall latency traces via Go workers and Redis SSE.',
    tags: ['Go', 'Next.js', 'Redis', 'PostgreSQL'],
    href: 'https://github.com/MannuVilasara',
  },
  {
    id: '02',
    title: 'CyberSuite',
    subtitle: 'Security Control Plane',
    category: 'Platform & Infra',
    date: 'Nov 2025',
    description:
      'Turborepo microservices security platform unifying vulnerability scanning, immutable PostgreSQL audit trails, and isolated Docker containers.',
    tags: ['Turborepo', 'Docker', 'PostgreSQL', 'Redis'],
    href: 'https://github.com/MannuVilasara/cybersuite',
  },
  {
    id: '03',
    title: 'Campus Kiosk',
    subtitle: 'Offline-First Kiosk Platform',
    category: 'CLI & Tooling',
    date: 'Feb 2026',
    description:
      'Touchscreen Electron kiosk with offline SQLite cache, 360° panoramic campus tours, and automated GitHub Releases delta updates.',
    tags: ['Electron', 'Express', 'Vite', 'React'],
    href: 'https://github.com/MannuVilasara',
  },
  {
    id: '04',
    title: 'Educlinic Campus',
    subtitle: 'Student & Alumni Network',
    category: 'Web Apps',
    date: 'Oct 2024',
    description:
      'Low-latency Socket.io campus chat rooms, event RSVP board, and verified alumni directory tuned for mobile networks.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io'],
    href: 'https://campus.educlinic.org/',
  },
];
