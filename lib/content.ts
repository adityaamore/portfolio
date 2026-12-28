export const site = {
  name: 'Aditya More',
  email: 'adityamore.cse@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adityamore23/',
  college: 'Amrutvahini College of Engineering (Autonomous)',
  demo: 'https://yatrasetu-tau.vercel.app/',
  youtube: 'https://youtu.be/thBEYGnhghw',
  availability: 'Open to paid Summer 2027 internships in SDE, backend and full-stack roles.',
  title: 'Aditya More',
  description:
    'I am Aditya More, a second-year Computer Engineering student at Amrutvahini College of Engineering (Autonomous), Sangamner.',
  ogAlt: 'Aditya More: minimal off-white portfolio with a lowercase italic navigation rail.',
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:4173').replace(/\/+$/, '');

export const about = {
  lede: 'Second-year Computer Engineering student working on backend systems, full-stack web apps, DSA, AI-assisted coding tools and cybersecurity basics.',
  paragraphs: [
    'I am pursuing a B.Tech in Computer Engineering (CSE), class of 2029, at Amrutvahini College of Engineering (Autonomous) in Sangamner, Maharashtra.',
    'Most of my time goes into Java, DSA, TypeScript, React, Vite, Tailwind CSS and learning Spring Boot. I am looking for a paid Summer 2027 software engineering internship.',
  ],
  facts: [
    { label: 'Program', value: 'B.Tech Computer Engineering (CSE), Second Year' },
    { label: 'Class of', value: '2029' },
    { label: 'College', value: 'Amrutvahini College of Engineering (Autonomous)' },
    { label: 'Location', value: 'Sangamner, Maharashtra' },
    { label: 'Availability', value: site.availability },
  ],
} as const;

export const skillGroups = [
  { label: 'Languages', items: ['Java (Core Java & DSA)', 'TypeScript', 'JavaScript', 'SQL', 'C++'] },
  { label: 'Frameworks & Libraries', items: ['React', 'Vite', 'Tailwind CSS', 'Spring Boot', 'Next.js', 'Node.js'] },
  { label: 'Tools & Workflows', items: ['Git', 'GitHub', 'GitHub CLI', 'IntelliJ IDEA', 'Claude Code', 'Antigravity', 'MCP servers'] },
  { label: 'Areas of interest', items: ['Backend & Full-Stack Engineering', 'DSA', 'AI-assisted development / MCP', 'Cybersecurity fundamentals'] },
] as const;

export const timeline = [
  { name: 'HackCelestial 3.0 Finalist', date: '2026.09.27', href: '/projects/yatrasetu/' },
] as const;

export type Plate = {
  plate: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
};

export const plates: Plate[] = [
  {
    plate: '01',
    src: '/projects/dashboard.webp',
    width: 1344,
    height: 944,
    title: 'Trip dashboard',
    caption: 'Five bookings sit on one rail: flight, airport transfer, hotel, Eiffel Tower tour and train, with a button to simulate a delay.',
    alt: 'YatraSetu trip dashboard showing five connected bookings on a timeline.',
  },
  {
    plate: '02',
    src: '/projects/impact.webp',
    width: 1344,
    height: 944,
    title: 'Impact analysis',
    caption: 'After a three-hour flight delay, the airport transfer is missed while the hotel, tour and train stay clear.',
    alt: 'YatraSetu impact analysis after a three-hour flight delay.',
  },
  {
    plate: '03',
    src: '/projects/recovery.webp',
    width: 1344,
    height: 944,
    title: 'Recovery options',
    caption: 'Recommended, Lowest cost and Fastest side by side with added cost, bookings changed and time impact.',
    alt: 'YatraSetu recovery options comparing three fixed plans.',
  },
  {
    plate: '04',
    src: '/projects/plan.webp',
    width: 1344,
    height: 944,
    title: 'Plan detail',
    caption: 'Before-and-after view for the Recommended plan: keep the flight, move pickup to 11:00 PM and shift the Eiffel Tower tour to 20 September.',
    alt: 'YatraSetu plan review showing before and after booking changes.',
  },
  {
    plate: '05',
    src: '/projects/updated.webp',
    width: 1344,
    height: 944,
    title: 'Updated itinerary',
    caption: 'Applying a plan rewrites the itinerary and saves it in browser localStorage.',
    alt: 'YatraSetu updated itinerary showing the recovered trip.',
  },
];

export const stackItems = ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'clsx', 'tailwind-merge', 'oxlint', 'Vercel'] as const;
