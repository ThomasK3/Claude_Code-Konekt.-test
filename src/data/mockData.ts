// ============================================================================
// Konekt. Mock Data — Simulating "Converge 2026" Tech Conference
// ============================================================================

// --- Utility Helpers ---
const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// --- Type Definitions ---
export interface Sponsor {
  id: string;
  name: string;
  tier: 'platinum' | 'gold' | 'silver' | 'bronze';
  logo: string;
  tagline: string;
  impressions: number;
  qrScans: number;
  sponsorshipCost: number;
  color: string;
}

export interface Session {
  id: string;
  title: string;
  speaker: string;
  speakerTitle: string;
  speakerAvatar: string;
  track: string;
  startTime: string;
  endTime: string;
  room: string;
  description: string;
  attendeeCount: number;
  maxCapacity: number;
  tags: string[];
  sponsorId?: string;
}

export interface Question {
  id: string;
  sessionId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  upvotes: number;
  downvotes: number;
  timestamp: string;
  isAnswered: boolean;
}

export interface Attendee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  company: string;
  title: string;
  tier: 'vip' | 'general' | 'speaker' | 'sponsor' | 'student';
  bio: string;
  interests: string[];
  dietaryRestrictions: string;
  tshirtSize: string;
  checkedIn: boolean;
  checkInTime?: string;
  xp: number;
  connectionsCount: number;
  ticketId: string;
  linkedIn?: string;
  twitter?: string;
}

export interface Connection {
  id: string;
  fromUserId: string;
  toUserId: string;
  timestamp: string;
}

export interface EventData {
  id: string;
  name: string;
  tagline: string;
  date: string;
  endDate: string;
  location: string;
  venue: string;
  coverImage: string;
  description: string;
  totalRegistered: number;
  totalCheckedIn: number;
  isLive: boolean;
  organizer: string;
}

export interface CheckinDataPoint {
  time: string;
  actual: number;
  expected: number;
}

export interface FunnelStep {
  stage: string;
  count: number;
  color: string;
}

export interface MatchmakingScore {
  category: string;
  juniorSenior: number;
  investorStartup: number;
  designerDev: number;
  mentorMentee: number;
}

export interface ExploreEvent {
  id: string;
  name: string;
  date: string;
  location: string;
  coverImage: string;
  attendees: number;
  price: string;
  category: string;
  description: string;
}

// --- Avatar Generation ---
const avatarStyles = ['adventurer', 'avataaars', 'bottts', 'fun-emoji', 'lorelei', 'notionists', 'open-peeps', 'pixel-art'];
const getAvatar = (seed: string) =>
  `https://api.dicebear.com/7.x/${pick(avatarStyles)}/svg?seed=${encodeURIComponent(seed)}`;

// --- Company & Title Data ---
const companies = [
  'Stripe', 'Vercel', 'Figma', 'Notion', 'Linear', 'Supabase', 'Railway', 'Planetscale',
  'Resend', 'Clerk', 'Neon', 'Turso', 'Fly.io', 'Deno', 'Bun', 'Astro', 'Remix',
  'Tailwind Labs', 'Prisma', 'tRPC', 'Drizzle', 'Convex', 'Upstash', 'Inngest',
  'Temporal', 'LaunchDarkly', 'PostHog', 'Sentry', 'Datadog', 'Grafana Labs',
  'HashiCorp', 'Pulumi', 'SST', 'Cloudflare', 'AWS', 'Google Cloud', 'Microsoft',
  'Meta', 'Apple', 'Netflix', 'Spotify', 'Airbnb', 'Uber', 'DoorDash', 'Snap',
  'Discord', 'Slack', 'Atlassian', 'GitHub', 'GitLab', 'JetBrains', 'MongoDB',
  'CockroachDB', 'Fauna', 'Algolia', 'Meilisearch', 'Typesense', 'OpenAI', 'Anthropic',
  'Mistral AI', 'Cohere', 'HuggingFace', 'Replicate', 'Modal', 'Together AI',
  'Anyscale', 'LangChain', 'Pinecone', 'Weaviate', 'Qdrant', 'ChromaDB',
  'Scale AI', 'Weights & Biases', 'Roboflow', 'Stability AI', 'Midjourney',
  'a]pha ventures', 'TechStars', 'Y Combinator', 'Sequoia Capital', 'Andreessen Horowitz',
  'Accel', 'Benchmark', 'Lightspeed Venture Partners', 'Index Ventures', 'Greylock',
];

const titles = [
  'Software Engineer', 'Senior Software Engineer', 'Staff Engineer', 'Principal Engineer',
  'Engineering Manager', 'VP of Engineering', 'CTO', 'CEO', 'Co-Founder',
  'Product Manager', 'Senior Product Manager', 'Head of Product', 'VP of Product',
  'Designer', 'Senior Designer', 'Design Lead', 'Head of Design', 'VP of Design',
  'Data Scientist', 'ML Engineer', 'AI Researcher', 'Research Scientist',
  'DevRel Engineer', 'Developer Advocate', 'Head of DevRel',
  'Solutions Architect', 'Cloud Architect', 'Platform Engineer',
  'Frontend Engineer', 'Backend Engineer', 'Full-Stack Engineer',
  'Mobile Engineer', 'iOS Engineer', 'Android Engineer',
  'SRE', 'Infrastructure Engineer', 'Security Engineer',
  'QA Engineer', 'Test Automation Engineer',
  'Technical Writer', 'Engineering Director',
  'Student', 'Intern', 'Junior Developer',
  'Founder', 'Investor', 'Partner', 'Managing Director',
];

const firstNames = [
  'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
  'Isabella', 'William', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia',
  'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander', 'Abigail', 'Daniel',
  'Emily', 'Michael', 'Madison', 'Aiden', 'Elizabeth', 'Jackson', 'Sofia',
  'Sebastian', 'Avery', 'Jack', 'Ella', 'Owen', 'Scarlett', 'Samuel',
  'Grace', 'Ryan', 'Lily', 'Nathan', 'Chloe', 'Carter', 'Victoria',
  'Luke', 'Riley', 'Dylan', 'Aria', 'Andrew', 'Zoey', 'Isaac',
  'Priya', 'Raj', 'Aisha', 'Kai', 'Yuki', 'Jin', 'Wei', 'Amir',
  'Fatima', 'Omar', 'Leila', 'Hassan', 'Noor', 'Tariq', 'Zara',
  'Hiroshi', 'Sakura', 'Chen', 'Lin', 'Sanjay', 'Ananya', 'Vikram',
  'Mei', 'Daisuke', 'Hana', 'Ravi', 'Deepa', 'Arjun', 'Kavitha',
  'Marcus', 'Aaliyah', 'Jamal', 'Imani', 'Kwame', 'Nia', 'Darius',
  'Kenji', 'Yuna', 'Takeshi', 'Mina', 'Alejandro', 'Camila', 'Diego',
  'Valentina', 'Mateo', 'Luna', 'Santiago', 'Gabriela', 'Andrei', 'Natasha',
];

const lastNames = [
  'Anderson', 'Martinez', 'Thompson', 'Garcia', 'Robinson', 'Clark', 'Rodriguez',
  'Lewis', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'Hernandez', 'King',
  'Wright', 'Lopez', 'Hill', 'Scott', 'Green', 'Adams', 'Baker', 'Gonzalez',
  'Nelson', 'Carter', 'Mitchell', 'Perez', 'Roberts', 'Turner', 'Phillips',
  'Campbell', 'Parker', 'Evans', 'Edwards', 'Collins', 'Stewart', 'Sanchez',
  'Morris', 'Rogers', 'Reed', 'Cook', 'Morgan', 'Bell', 'Murphy', 'Bailey',
  'Patel', 'Singh', 'Kumar', 'Chen', 'Wang', 'Li', 'Zhang', 'Liu',
  'Tanaka', 'Yamamoto', 'Suzuki', 'Kim', 'Park', 'Choi', 'Nguyen',
  'Sharma', 'Gupta', 'Mehta', 'Rao', 'Das', 'Malik', 'Khan',
  'Ahmed', 'Ali', 'Hassan', 'Ibrahim', 'Okafor', 'Adeyemi', 'Mensah',
  'Petrov', 'Ivanov', 'Smirnov', 'Mueller', 'Schmidt', 'Weber', 'Fischer',
  'Fernandez', 'Santos', 'Costa', 'Oliveira', 'Silva', 'Rossi', 'Bianchi',
];

const interests = [
  'React', 'TypeScript', 'Node.js', 'Next.js', 'GraphQL', 'Rust', 'Go',
  'Python', 'Machine Learning', 'AI/LLMs', 'Cloud Architecture', 'DevOps',
  'Web3', 'Mobile Development', 'UI/UX Design', 'System Design', 'Databases',
  'Open Source', 'Startups', 'Venture Capital', 'Product Management',
  'Developer Experience', 'Performance Engineering', 'Security',
  'Edge Computing', 'Serverless', 'Microservices', 'API Design',
  'Data Engineering', 'Observability', 'Testing', 'Accessibility',
];

const dietaryOptions = ['None', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Kosher', 'Nut-Free', 'Dairy-Free'];
const tshirtSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const tiers: Attendee['tier'][] = ['general', 'general', 'general', 'general', 'vip', 'speaker', 'sponsor', 'student', 'student'];

// --- Generate 520 Attendees ---
const generateAttendees = (): Attendee[] => {
  const attendees: Attendee[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < 520; i++) {
    let name: string;
    do {
      name = `${pick(firstNames)} ${pick(lastNames)}`;
    } while (usedNames.has(name));
    usedNames.add(name);

    const tier = pick(tiers);
    const checkedIn = Math.random() < 0.72;
    const userInterests = Array.from(
      { length: randomBetween(2, 5) },
      () => pick(interests)
    ).filter((v, i, a) => a.indexOf(v) === i);

    attendees.push({
      id: `user-${i.toString().padStart(4, '0')}`,
      name,
      email: `${name.toLowerCase().replace(/\s/g, '.')}@${pick(companies).toLowerCase().replace(/[^a-z]/g, '')}.com`,
      avatar: getAvatar(name),
      company: pick(companies),
      title: pick(titles),
      tier,
      bio: `Passionate ${pick(titles).toLowerCase()} focused on ${pick(interests).toLowerCase()} and ${pick(interests).toLowerCase()}.`,
      interests: userInterests,
      dietaryRestrictions: pick(dietaryOptions),
      tshirtSize: pick(tshirtSizes),
      checkedIn,
      checkInTime: checkedIn ? `2026-03-15T${String(randomBetween(7, 10)).padStart(2, '0')}:${String(randomBetween(0, 59)).padStart(2, '0')}:00` : undefined,
      xp: checkedIn ? randomBetween(0, 450) : 0,
      connectionsCount: checkedIn ? randomBetween(0, 25) : 0,
      ticketId: `CNVG-${String(randomBetween(10000, 99999))}`,
      linkedIn: Math.random() > 0.3 ? `linkedin.com/in/${name.toLowerCase().replace(/\s/g, '-')}` : undefined,
      twitter: Math.random() > 0.4 ? `@${name.split(' ')[0].toLowerCase()}${randomBetween(1, 999)}` : undefined,
    });
  }

  return attendees;
};

export const attendees: Attendee[] = generateAttendees();

// Current user (logged-in attendee)
export const currentAttendee: Attendee = {
  id: 'user-current',
  name: 'Alex Rivera',
  email: 'alex.rivera@vercel.com',
  avatar: getAvatar('Alex Rivera'),
  company: 'Vercel',
  title: 'Senior Frontend Engineer',
  tier: 'vip',
  bio: 'Building the future of the web, one component at a time. Passionate about React, TypeScript, and developer experience.',
  interests: ['React', 'TypeScript', 'Next.js', 'UI/UX Design', 'Performance Engineering'],
  dietaryRestrictions: 'Vegetarian',
  tshirtSize: 'L',
  checkedIn: true,
  checkInTime: '2026-03-15T08:12:00',
  xp: 280,
  connectionsCount: 14,
  ticketId: 'CNVG-00001',
  linkedIn: 'linkedin.com/in/alex-rivera',
  twitter: '@alexrivera_dev',
};

// --- Sponsors ---
export const sponsors: Sponsor[] = [
  {
    id: 'sp-01', name: 'Vercel', tier: 'platinum', logo: '▲',
    tagline: 'Develop. Preview. Ship.', impressions: 48200, qrScans: 1842,
    sponsorshipCost: 50000, color: '#000000',
  },
  {
    id: 'sp-02', name: 'Supabase', tier: 'platinum', logo: '⚡',
    tagline: 'The open source Firebase alternative', impressions: 41300, qrScans: 1567,
    sponsorshipCost: 50000, color: '#3ECF8E',
  },
  {
    id: 'sp-03', name: 'Stripe', tier: 'gold', logo: '💳',
    tagline: 'Financial infrastructure for the internet', impressions: 35100, qrScans: 1203,
    sponsorshipCost: 30000, color: '#635BFF',
  },
  {
    id: 'sp-04', name: 'Cloudflare', tier: 'gold', logo: '☁️',
    tagline: 'The Web Performance & Security Company', impressions: 33800, qrScans: 1145,
    sponsorshipCost: 30000, color: '#F38020',
  },
  {
    id: 'sp-05', name: 'Anthropic', tier: 'gold', logo: '🧠',
    tagline: 'AI Safety & Research', impressions: 39700, qrScans: 1689,
    sponsorshipCost: 30000, color: '#D4A574',
  },
  {
    id: 'sp-06', name: 'Linear', tier: 'silver', logo: '◆',
    tagline: 'The issue tracking tool you\'ll enjoy using', impressions: 22400, qrScans: 812,
    sponsorshipCost: 15000, color: '#5E6AD2',
  },
  {
    id: 'sp-07', name: 'PostHog', tier: 'silver', logo: '🦔',
    tagline: 'Open source product analytics', impressions: 19800, qrScans: 723,
    sponsorshipCost: 15000, color: '#F9BD2B',
  },
  {
    id: 'sp-08', name: 'Resend', tier: 'silver', logo: '✉️',
    tagline: 'Email for developers', impressions: 18200, qrScans: 654,
    sponsorshipCost: 15000, color: '#000000',
  },
  {
    id: 'sp-09', name: 'Neon', tier: 'bronze', logo: '🟢',
    tagline: 'Serverless Postgres', impressions: 12100, qrScans: 421,
    sponsorshipCost: 8000, color: '#00E699',
  },
  {
    id: 'sp-10', name: 'Turso', tier: 'bronze', logo: '🐢',
    tagline: 'SQLite for Production', impressions: 10500, qrScans: 367,
    sponsorshipCost: 8000, color: '#4FF8D2',
  },
];

// --- Sessions ---
export const sessions: Session[] = [
  {
    id: 'sess-01', title: 'Opening Keynote: The Next Wave of Web Development',
    speaker: 'Guillermo Rauch', speakerTitle: 'CEO, Vercel',
    speakerAvatar: getAvatar('Guillermo Rauch'), track: 'Keynote',
    startTime: '09:00', endTime: '09:45', room: 'Main Stage',
    description: 'A deep dive into the future of web development, from edge computing to AI-assisted coding.',
    attendeeCount: 480, maxCapacity: 500, tags: ['Keynote', 'Web', 'Future'],
    sponsorId: 'sp-01',
  },
  {
    id: 'sess-02', title: 'Building Type-Safe Full-Stack Apps with tRPC & Drizzle',
    speaker: 'Theo Browne', speakerTitle: 'Creator of create-t3-app',
    speakerAvatar: getAvatar('Theo Browne'), track: 'Engineering',
    startTime: '10:00', endTime: '10:45', room: 'Track A',
    description: 'Learn how to build end-to-end type-safe applications using tRPC and Drizzle ORM.',
    attendeeCount: 310, maxCapacity: 350, tags: ['TypeScript', 'Full-Stack', 'tRPC'],
  },
  {
    id: 'sess-03', title: 'The Art of Serverless: From Zero to Scale',
    speaker: 'Dax Raad', speakerTitle: 'Creator of SST',
    speakerAvatar: getAvatar('Dax Raad'), track: 'Infrastructure',
    startTime: '10:00', endTime: '10:45', room: 'Track B',
    description: 'A practical guide to building serverless applications that scale to millions of users.',
    attendeeCount: 245, maxCapacity: 300, tags: ['Serverless', 'AWS', 'Infrastructure'],
  },
  {
    id: 'sess-04', title: 'Design Systems That Scale: Lessons from Figma',
    speaker: 'Diana Mounter', speakerTitle: 'Head of Design, GitHub',
    speakerAvatar: getAvatar('Diana Mounter'), track: 'Design',
    startTime: '11:00', endTime: '11:45', room: 'Track A',
    description: 'How to build and maintain design systems that work across hundreds of engineers and designers.',
    attendeeCount: 278, maxCapacity: 350, tags: ['Design', 'Systems', 'UI/UX'],
  },
  {
    id: 'sess-05', title: 'LLMs in Production: Real Patterns, Real Problems',
    speaker: 'Amanda Askell', speakerTitle: 'Researcher, Anthropic',
    speakerAvatar: getAvatar('Amanda Askell'), track: 'AI/ML',
    startTime: '11:00', endTime: '11:45', room: 'Track B',
    description: 'Practical patterns for deploying LLMs in production, including prompt engineering, evals, and guardrails.',
    attendeeCount: 340, maxCapacity: 350, tags: ['AI', 'LLMs', 'Production'],
    sponsorId: 'sp-05',
  },
  {
    id: 'sess-06', title: 'Lunch Break & Networking',
    speaker: '', speakerTitle: '',
    speakerAvatar: '', track: 'Break',
    startTime: '12:00', endTime: '13:00', room: 'Main Hall',
    description: 'Enjoy catered lunch and connect with fellow attendees. Sponsor booths will be open.',
    attendeeCount: 420, maxCapacity: 520, tags: ['Networking', 'Break'],
  },
  {
    id: 'sess-07', title: 'Postgres is All You Need',
    speaker: 'Paul Copplestone', speakerTitle: 'CEO, Supabase',
    speakerAvatar: getAvatar('Paul Copplestone'), track: 'Engineering',
    startTime: '13:00', endTime: '13:45', room: 'Track A',
    description: 'Why Postgres is the only database you need — from CRUD to full-text search to vector embeddings.',
    attendeeCount: 295, maxCapacity: 350, tags: ['Postgres', 'Database', 'Supabase'],
    sponsorId: 'sp-02',
  },
  {
    id: 'sess-08', title: 'Edge Computing: The Network is the Computer',
    speaker: 'Rita Kozlov', speakerTitle: 'VP Product, Cloudflare',
    speakerAvatar: getAvatar('Rita Kozlov'), track: 'Infrastructure',
    startTime: '13:00', endTime: '13:45', room: 'Track B',
    description: 'How edge computing is reshaping the way we build and deploy applications globally.',
    attendeeCount: 210, maxCapacity: 300, tags: ['Edge', 'Cloudflare', 'Performance'],
    sponsorId: 'sp-04',
  },
  {
    id: 'sess-09', title: 'React Server Components: A Deep Dive',
    speaker: 'Dan Abramov', speakerTitle: 'Independent Engineer',
    speakerAvatar: getAvatar('Dan Abramov'), track: 'Engineering',
    startTime: '14:00', endTime: '14:45', room: 'Main Stage',
    description: 'Understanding the mental model behind React Server Components and how they change everything.',
    attendeeCount: 460, maxCapacity: 500, tags: ['React', 'RSC', 'Architecture'],
  },
  {
    id: 'sess-10', title: 'Workshop: Build a Real-Time App with Supabase',
    speaker: 'Jon Meyers', speakerTitle: 'DevRel, Supabase',
    speakerAvatar: getAvatar('Jon Meyers'), track: 'Workshop',
    startTime: '15:00', endTime: '16:30', room: 'Workshop Room',
    description: 'Hands-on workshop building a real-time collaborative application with Supabase Realtime and Auth.',
    attendeeCount: 120, maxCapacity: 150, tags: ['Workshop', 'Supabase', 'Real-Time'],
    sponsorId: 'sp-02',
  },
  {
    id: 'sess-11', title: 'The State of CSS in 2026',
    speaker: 'Adam Wathan', speakerTitle: 'Creator of Tailwind CSS',
    speakerAvatar: getAvatar('Adam Wathan'), track: 'Design',
    startTime: '15:00', endTime: '15:45', room: 'Track A',
    description: 'What\'s new in CSS, where Tailwind is headed, and why utility-first won.',
    attendeeCount: 320, maxCapacity: 350, tags: ['CSS', 'Tailwind', 'Design'],
  },
  {
    id: 'sess-12', title: 'Closing Keynote: Building for the Next Billion Users',
    speaker: 'Sarah Drasner', speakerTitle: 'VP of Engineering, Google',
    speakerAvatar: getAvatar('Sarah Drasner'), track: 'Keynote',
    startTime: '17:00', endTime: '17:45', room: 'Main Stage',
    description: 'How to build inclusive, performant, and accessible products that serve everyone.',
    attendeeCount: 390, maxCapacity: 500, tags: ['Keynote', 'Accessibility', 'Performance'],
  },
];

// --- Questions for Sessions ---
const generateQuestions = (): Question[] => {
  const questions: Question[] = [];
  const questionTexts = [
    'How do you handle state management at scale with this approach?',
    'What are the performance implications of this in production?',
    'Can you share the migration strategy for existing apps?',
    'How does this compare to the competition?',
    'What\'s the learning curve for teams adopting this?',
    'Can you talk about the security considerations?',
    'How do you handle error boundaries and fallbacks?',
    'What\'s the testing strategy you recommend?',
    'How does this work with monorepo setups?',
    'What\'s the cost structure for enterprise usage?',
    'Can this be used with existing REST APIs?',
    'How do you handle caching and invalidation?',
    'What monitoring tools do you recommend with this?',
    'How does this integrate with CI/CD pipelines?',
    'What are the accessibility implications?',
    'Can you share any benchmarks or case studies?',
    'How do you manage breaking changes between versions?',
    'What\'s the roadmap for the next 12 months?',
    'How does this work in offline-first scenarios?',
    'What are the limitations you\'ve encountered?',
  ];

  sessions.forEach((session) => {
    if (session.track === 'Break') return;
    const numQuestions = randomBetween(3, 8);
    for (let i = 0; i < numQuestions; i++) {
      const user = pick(attendees);
      questions.push({
        id: `q-${session.id}-${i}`,
        sessionId: session.id,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        text: pick(questionTexts),
        upvotes: randomBetween(0, 45),
        downvotes: randomBetween(0, 5),
        timestamp: `2026-03-15T${session.startTime}:${String(randomBetween(0, 59)).padStart(2, '0')}`,
        isAnswered: Math.random() > 0.6,
      });
    }
  });

  return questions;
};

export const questions: Question[] = generateQuestions();

// --- Connections ---
const generateConnections = (): Connection[] => {
  const conns: Connection[] = [];
  for (let i = 0; i < 180; i++) {
    const from = pick(attendees);
    let to = pick(attendees);
    while (to.id === from.id) to = pick(attendees);
    conns.push({
      id: `conn-${i}`,
      fromUserId: from.id,
      toUserId: to.id,
      timestamp: `2026-03-15T${String(randomBetween(8, 17)).padStart(2, '0')}:${String(randomBetween(0, 59)).padStart(2, '0')}:00`,
    });
  }
  return conns;
};

export const connections: Connection[] = generateConnections();

// --- Main Event ---
export const mainEvent: EventData = {
  id: 'evt-001',
  name: 'Converge 2026',
  tagline: 'Where builders meet the future',
  date: '2026-03-15',
  endDate: '2026-03-15',
  location: 'San Francisco, CA',
  venue: 'The Moscone Center',
  coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200',
  description: 'The premier tech conference for developers, designers, and founders building the next generation of web applications.',
  totalRegistered: 520,
  totalCheckedIn: attendees.filter((a) => a.checkedIn).length,
  isLive: true,
  organizer: 'Konekt. Events',
};

// --- Check-in Heatmap Data ---
export const checkinHeatmap: CheckinDataPoint[] = [
  { time: '7:00', actual: 2, expected: 5 },
  { time: '7:15', actual: 8, expected: 12 },
  { time: '7:30', actual: 18, expected: 22 },
  { time: '7:45', actual: 35, expected: 30 },
  { time: '8:00', actual: 62, expected: 55 },
  { time: '8:15', actual: 85, expected: 70 },
  { time: '8:30', actual: 78, expected: 60 },
  { time: '8:45', actual: 52, expected: 40 },
  { time: '9:00', actual: 38, expected: 25 },
  { time: '9:15', actual: 22, expected: 15 },
  { time: '9:30', actual: 15, expected: 10 },
  { time: '9:45', actual: 8, expected: 8 },
  { time: '10:00', actual: 12, expected: 6 },
  { time: '10:15', actual: 6, expected: 4 },
  { time: '10:30', actual: 4, expected: 3 },
  { time: '10:45', actual: 3, expected: 2 },
  { time: '11:00', actual: 5, expected: 2 },
  { time: '11:30', actual: 2, expected: 1 },
  { time: '12:00', actual: 1, expected: 1 },
];

// --- Funnel Data ---
export const funnelData: FunnelStep[] = [
  { stage: 'Registered', count: 520, color: '#FF6B6B' },
  { stage: 'Morning Check-in', count: 374, color: '#FF8E8E' },
  { stage: 'Lunch Attendance', count: 340, color: '#FF9F43' },
  { stage: 'Afternoon Keynote', count: 298, color: '#FFB76B' },
  { stage: 'Closing Session', count: 245, color: '#FFD93D' },
];

// --- Matchmaking Quality Scores ---
export const matchmakingScores: MatchmakingScore[] = [
  { category: 'Shared Interests', juniorSenior: 72, investorStartup: 85, designerDev: 68, mentorMentee: 90 },
  { category: 'Conversations', juniorSenior: 45, investorStartup: 78, designerDev: 82, mentorMentee: 65 },
  { category: 'Connections Made', juniorSenior: 38, investorStartup: 62, designerDev: 71, mentorMentee: 55 },
  { category: 'Follow-ups', juniorSenior: 22, investorStartup: 55, designerDev: 48, mentorMentee: 42 },
  { category: 'Session Overlap', juniorSenior: 65, investorStartup: 40, designerDev: 75, mentorMentee: 70 },
  { category: 'Rating', juniorSenior: 80, investorStartup: 88, designerDev: 85, mentorMentee: 92 },
];

// --- Explore Events ---
export const exploreEvents: ExploreEvent[] = [
  {
    id: 'exp-01', name: 'React Summit 2026',
    date: 'April 18-19, 2026', location: 'Amsterdam, Netherlands',
    coverImage: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600',
    attendees: 2400, price: '$399', category: 'Conference',
    description: 'The biggest React conference in the world returns with 40+ speakers.',
  },
  {
    id: 'exp-02', name: 'AI Engineer World\'s Fair',
    date: 'June 25-27, 2026', location: 'San Francisco, CA',
    coverImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600',
    attendees: 5000, price: '$799', category: 'Conference',
    description: 'The definitive event for AI engineers building the future of intelligent systems.',
  },
  {
    id: 'exp-03', name: 'Figma Config 2026',
    date: 'May 10-11, 2026', location: 'San Francisco, CA',
    coverImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600',
    attendees: 8000, price: 'Free', category: 'Design',
    description: 'Figma\'s annual conference for designers and developers.',
  },
  {
    id: 'exp-04', name: 'NodeConf EU',
    date: 'November 3-5, 2026', location: 'Kilkenny, Ireland',
    coverImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600',
    attendees: 800, price: '$599', category: 'Conference',
    description: 'The premier European Node.js conference in the heart of Ireland.',
  },
  {
    id: 'exp-05', name: 'Startup Grind Global',
    date: 'March 28, 2026', location: 'Redwood City, CA',
    coverImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600',
    attendees: 3000, price: '$299', category: 'Startup',
    description: 'Connect with founders, investors, and innovators from around the globe.',
  },
  {
    id: 'exp-06', name: 'CSSConf Budapest',
    date: 'September 15, 2026', location: 'Budapest, Hungary',
    coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600',
    attendees: 600, price: '$199', category: 'Conference',
    description: 'A single-day, single-track conference dedicated to the art of CSS.',
  },
  {
    id: 'exp-07', name: 'DevOps Days London',
    date: 'July 8-9, 2026', location: 'London, UK',
    coverImage: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600',
    attendees: 1200, price: '$349', category: 'DevOps',
    description: 'Two days of talks, workshops, and open spaces on DevOps culture and practices.',
  },
  {
    id: 'exp-08', name: 'PyCon US 2026',
    date: 'May 15-23, 2026', location: 'Pittsburgh, PA',
    coverImage: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600',
    attendees: 4000, price: '$450', category: 'Conference',
    description: 'The largest annual gathering of the Python community.',
  },
];

// --- Top Networkers (leaderboard) ---
export const getTopNetworkers = () =>
  [...attendees]
    .sort((a, b) => b.connectionsCount - a.connectionsCount)
    .slice(0, 10);
