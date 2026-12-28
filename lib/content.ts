export const site = {
  name: 'Aditya More',
  shortName: 'AM',
  email: 'adityamore.cse@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adityamore23/',
  linkedinLabel: 'Aditya More on LinkedIn',
  demo: 'https://yatrasetu-tau.vercel.app/',
  youtube: 'https://youtu.be/thBEYGnhghw',
  degree: 'B.Tech Computer Engineering (CSE)',
  college: 'Amrutvahini College of Engineering (Autonomous)',
  location: 'Sangamner, Maharashtra',
  classOf: '2029',
  availability: 'Open to paid Summer 2027 internships in SDE, backend and full-stack roles.',
  availabilityShort: 'Open to paid Summer 2027 internships',
  title: 'Aditya More',
  description:
    'Portfolio of Aditya More, a second-year Computer Engineering student at Amrutvahini College of Engineering (Autonomous), Sangamner.',
  ogAlt:
    'Aditya More portfolio: an off-white typographic page with a right-aligned lowercase italic navigation rail and the heading Aditya More.',
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:4173'
).replace(/\/+$/, '');

export const about = {
  lede:
    'Second-year Computer Engineering student focused on backend and full-stack engineering, data structures and algorithms, AI-assisted development with MCP tools, and cybersecurity fundamentals.',
  paragraphs: [
    'Aditya More is pursuing a B.Tech in Computer Engineering (CSE), class of 2029, at Amrutvahini College of Engineering (Autonomous) in Sangamner, Maharashtra.',
    'Focus sits in backend and full-stack fundamentals — Java, DSA, TypeScript, React, Vite, Tailwind CSS and Spring Boot — with an eye toward a paid Summer 2027 software engineering internship.',
  ],
  facts: [
    { label: 'Program', value: 'B.Tech Computer Engineering (CSE), Second Year' },
    { label: 'Class of', value: '2029' },
    { label: 'College', value: 'Amrutvahini College of Engineering (Autonomous)' },
    { label: 'Location', value: 'Sangamner, Maharashtra' },
    { label: 'Availability', value: 'Open to paid Summer 2027 internships in SDE, backend and full-stack roles.' },
  ],
} as const;

export type SkillGroup = {
  index: string;
  label: string;
  items: readonly string[];
};

export const skillGroups: SkillGroup[] = [
  {
    index: '01',
    label: 'Languages',
    items: ['Java (Core Java & DSA)', 'TypeScript', 'JavaScript', 'SQL', 'C++'],
  },
  {
    index: '02',
    label: 'Frameworks & Libraries',
    items: ['React', 'Vite', 'Tailwind CSS', 'Spring Boot', 'Next.js', 'Node.js'],
  },
  {
    index: '03',
    label: 'Tools & Workflows',
    items: ['Git', 'GitHub', 'GitHub CLI', 'IntelliJ IDEA', 'Claude Code', 'Antigravity', 'MCP servers'],
  },
  {
    index: '04',
    label: 'Areas of interest',
    items: ['Backend & Full-Stack Engineering', 'DSA', 'AI-assisted development / MCP', 'Cybersecurity fundamentals'],
  },
];

export type TimelineEntry = {
  index: string;
  name: string;
  type: string;
  href?: string;
  featured?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    index: '01',
    name: 'HackCelestial 3.0 Finalist',
    type: 'Hackathon',
    href: '/projects/yatrasetu/',
    featured: true,
  },
];

export type Plate = {
  id: string;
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
    id: 'dashboard',
    plate: '01',
    src: '/projects/dashboard.webp',
    width: 1344,
    height: 944,
    title: 'Trip dashboard',
    caption:
      'Five bookings on one rail — flight, airport transfer, hotel, Eiffel Tower tour and train — with a single control to simulate a disruption.',
    alt:
      'Screenshot of the YatraSetu trip dashboard for a European Journey, showing the chronological timeline, five connected bookings and trip controls.',
  },
  {
    id: 'impact',
    plate: '02',
    src: '/projects/impact.webp',
    width: 1344,
    height: 944,
    title: 'Impact analysis',
    caption:
      'A simulated three-hour flight delay traced down the chain: airport transfer missed while hotel, tour and train remain clear.',
    alt:
      'Screenshot of YatraSetu impact analysis after a three-hour flight delay, showing the flight delayed, airport transfer likely missed, and hotel, tour and train unaffected.',
  },
  {
    id: 'recovery',
    plate: '03',
    src: '/projects/recovery.webp',
    width: 1344,
    height: 944,
    title: 'Recovery options',
    caption:
      'Recommended, Lowest cost and Fastest side by side with added cost, bookings changed and time impact.',
    alt:
      'Screenshot of YatraSetu recovery options comparing Recommended, Lowest cost and Fastest plans.',
  },
  {
    id: 'plan',
    plate: '04',
    src: '/projects/plan.webp',
    width: 1344,
    height: 944,
    title: 'Plan detail',
    caption:
      'Before-and-after review for the Recommended plan: keep the flight, move the airport pickup to 11:00 PM and move the Eiffel Tower tour to 20 September.',
    alt:
      'Screenshot of the YatraSetu plan review for the Recommended plan showing before and after booking changes.',
  },
  {
    id: 'updated',
    plate: '05',
    src: '/projects/updated.webp',
    width: 1344,
    height: 944,
    title: 'Updated itinerary',
    caption:
      'After applying the plan, the itinerary rewrites and persists in browser localStorage.',
    alt:
      'Screenshot of the YatraSetu updated itinerary showing the trip recovered with updated transfer and hotel entries.',
  },
];

export const stackItems = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Lucide React',
  'clsx',
  'tailwind-merge',
  'oxlint',
  'Vercel',
] as const;

export const routeLabels = ['Flight', 'Transfer', 'Hotel', 'Tour', 'Train'] as const;

export const stageAria: readonly string[] = [
  'Dependency chain: five bookings enter as one itinerary — flight, airport transfer, hotel, tour and train.',
  'Dependency chain: all five bookings are linked sequentially from arrival through onward train.',
  'Dependency chain: a flight delay shifts expected arrival forward.',
  'Dependency chain: airport transfer is missed; hotel, tour and train remain within buffer.',
  'Dependency chain: three fixed recovery plans are compared by cost, time and bookings changed.',
  'Dependency chain after applying the Recommended plan: itinerary rewritten and trip recovered.',
];
