export type Tag = "Mobile" | "Backend" | "Web" | "Open Source";

export type ProjectPreviewKind =
  | "video"
  | "map"
  | "directory"
  | "learning"
  | "quiz"
  | "portal"
  | "starter"
  | "workspace";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  name: string;
  description: string;
  tags: Tag[];
  stack: string[];
  role: string;
  problem: string;
  solution: string;
  impact: string[];
  metrics: ProjectMetric[];
  previewKind: ProjectPreviewKind;
  accent: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    name: "Vidflare",
    description:
      "YouTube-like video hosting platform with login, video uploads, comments, playlists, watchlist flows, view counts, channels, and subscriber-style features.",
    tags: ["Web", "Backend"],
    stack: ["React", "Vite", "Redux Toolkit", "Axios", "REST APIs", "Auth"],
    role: "Frontend architecture, API integration, auth flows, and product UI.",
    problem:
      "Video products have many connected states: account identity, uploaded content, playback context, comments, playlists, channels, and saved videos.",
    solution:
      "Built a responsive video platform experience with predictable Redux state, reusable content surfaces, and API-driven user flows for discovery and engagement.",
    impact: [
      "Turns a complex media app into clear reusable product modules.",
      "Keeps authenticated and public browsing flows separated cleanly.",
      "Creates a strong foundation for adding creator analytics or richer playback features.",
    ],
    metrics: [
      { label: "Product surface", value: "Video platform" },
      { label: "Core flows", value: "Auth + upload" },
      { label: "Frontend state", value: "Redux Toolkit" },
    ],
    previewKind: "video",
    accent: "#4f46e5",
    liveUrl: "https://main--vidflare.netlify.app/",
  },
  {
    name: "Employee GPS Tracker",
    description:
      "Real-time GPS-based employee work session tracking with geofencing, live location updates, and manager/employee role separation.",
    tags: ["Mobile"],
    stack: ["React Native", "Expo", "Socket.io", "Google Maps", "NativeWind"],
    role: "Mobile app implementation, realtime location flows, and role-based UX.",
    problem:
      "Field teams need trustworthy attendance and work-session visibility without making the employee app feel heavy or confusing.",
    solution:
      "Built manager and employee experiences around live location updates, geofence-aware sessions, and map-first status feedback.",
    impact: [
      "Gives managers a live operational view of active sessions.",
      "Keeps employee actions focused on starting, tracking, and ending work.",
      "Uses realtime updates so location state does not depend on manual refreshes.",
    ],
    metrics: [
      { label: "Realtime", value: "Socket.io" },
      { label: "Field UX", value: "GPS sessions" },
      { label: "Roles", value: "Manager/employee" },
    ],
    previewKind: "map",
    accent: "#0891b2",
  },
  {
    name: "Dhancharcha",
    description:
      "Published education and field-campaign app for RKMF's financial literacy initiative, with volunteer workflows and community outreach support.",
    tags: ["Mobile", "Backend"],
    stack: ["Django", "DRF", "React Native", "Expo", "Razorpay", "PostgreSQL"],
    role: "End-to-end product build across backend APIs, mobile app, auth, and billing.",
    problem:
      "A large financial-literacy campaign needs reliable mobile tooling for volunteers, content access, outreach operations, and field coordination.",
    solution:
      "Delivered a mobile-first app backed by Django APIs, authentication, structured campaign data, and operational flows for community education work.",
    impact: [
      "Supports a public financial-literacy campaign available on Google Play.",
      "Keeps volunteer-facing app flows organized around real field work.",
      "Helps campaign operations move beyond fragmented manual coordination.",
    ],
    metrics: [
      { label: "Store", value: "Google Play" },
      { label: "Downloads", value: "1K+" },
      { label: "Rating", value: "4.6" },
    ],
    previewKind: "directory",
    accent: "#059669",
    liveUrl: "https://play.google.com/store/apps/details?id=com.rkmf.dhancharcha&hl=en",
    liveLabel: "Play Store",
  },
  {
    name: "Delhi Jain Directory",
    description:
      "Published Shwetambar Jain community app for Delhi with member search, business listings, groups, announcements, events, and privacy controls.",
    tags: ["Mobile", "Backend"],
    stack: ["Django", "DRF", "React Native", "Expo", "PostgreSQL"],
    role: "Mobile and backend development for search, profiles, listings, groups, announcements, and privacy flows.",
    problem:
      "A local community directory has to keep verified member records, business promotion, group activity, and announcements in one trusted app.",
    solution:
      "Built mobile experiences and backend APIs for searchable member records, business profiles, community groups, real-time announcements, and privacy preferences.",
    impact: [
      "Makes community records easier to search and maintain.",
      "Promotes community-owned businesses through dedicated listings.",
      "Keeps events and urgent updates visible through announcements.",
    ],
    metrics: [
      { label: "Store", value: "Google Play" },
      { label: "Directory", value: "People + business" },
      { label: "Downloads", value: "50+" },
    ],
    previewKind: "directory",
    accent: "#0f766e",
    liveUrl: "https://play.google.com/store/apps/details?id=tech.jumpfast.jaindirectory&hl=en",
    liveLabel: "Play Store",
  },
  {
    name: "Tifo Academy",
    description:
      "Published learning platform with online courses, books, corporate training, course browsing, auth, and a native Android learning experience.",
    tags: ["Mobile", "Backend"],
    stack: ["Kotlin", "Jetpack Compose", "Django", "DRF", "PostgreSQL"],
    role: "Android app development with backend integration and authentication flows.",
    problem:
      "Learning apps need fast browsing, low-friction sign-in, and a course structure that feels native on Android.",
    solution:
      "Implemented a Jetpack Compose app connected to Django APIs, with JWT sessions, Google Sign-In, and course browsing screens.",
    impact: [
      "Creates a native Android learning experience instead of a web wrapper.",
      "Keeps authentication flexible with email and Google account entry points.",
      "Leaves room for progress tracking and richer lesson experiences.",
    ],
    metrics: [
      { label: "Android", value: "Compose" },
      { label: "Store", value: "Google Play" },
      { label: "Category", value: "Education" },
    ],
    previewKind: "learning",
    accent: "#7c3aed",
    liveUrl: "https://play.google.com/store/apps/details?id=com.tifoacademy.app&hl=en",
    liveLabel: "Play Store",
  },
  {
    name: "ClearWork",
    description:
      "AI-powered project management platform for agencies and studios that turns conversations into owned tickets, decisions, stakeholder updates, and execution clarity.",
    tags: ["Web", "Backend"],
    stack: [
      "Frontend",
      "Backend APIs",
      "AI workflows",
      "Ticketing",
      "Notifications",
      "Client collaboration",
    ],
    role: "Built with a team of two, working across backend and frontend product implementation.",
    problem:
      "Agencies juggle client calls, chats, documents, expectations, and project updates across too many places, so decisions get lost and ownership becomes unclear.",
    solution:
      "Built web product flows for an AI-assisted project management platform that captures notes and decisions, assigns tickets and owners, notifies stakeholders, and helps teams execute with clearer context.",
    impact: [
      "Turns client conversations and team commitments into structured project work.",
      "Gives agencies a clearer source of truth than scattered docs, chats, and spreadsheets.",
      "Brings backend workflows and frontend collaboration surfaces together in one product.",
    ],
    metrics: [
      { label: "Team", value: "2 builders" },
      { label: "Role", value: "Backend + frontend" },
      { label: "Market", value: "Agencies" },
    ],
    previewKind: "workspace",
    accent: "#0f172a",
    liveUrl: "https://clearwork.app/",
    liveLabel: "Live site",
  },
  {
    name: "LectureSync",
    description:
      "Kahoot-style live MCQ quiz platform with real-time WebSocket scoring, teacher control panel, and student participation app.",
    tags: ["Web", "Backend"],
    stack: ["Next.js", "Django", "WebSockets", "Redis", "Mantine UI"],
    role: "Realtime quiz architecture, teacher controls, student participation flow, and scoring.",
    problem:
      "Live classroom quizzes need fast state sync between a teacher dashboard and many participating students.",
    solution:
      "Built a WebSocket-driven quiz flow with teacher controls, live scoring, Redis-backed realtime state, and student answer submission.",
    impact: [
      "Turns lectures into synchronized interactive sessions.",
      "Separates teacher control state from student answer state.",
      "Supports immediate feedback loops through live scoring.",
    ],
    metrics: [
      { label: "Realtime", value: "WebSockets" },
      { label: "State", value: "Redis" },
      { label: "Mode", value: "Live quiz" },
    ],
    previewKind: "quiz",
    accent: "#ea580c",
  },
  {
    name: "RKMF Scholarship Portal",
    description:
      "Multi-role scholarship management portal for students, reviewers, accountants, and admins with Google/Outlook OAuth.",
    tags: ["Web", "Backend"],
    stack: ["Next.js", "Django", "PostgreSQL", "Google OAuth", "Azure MSAL"],
    role: "Full-stack portal development, multi-role workflow design, OAuth, and review tooling.",
    problem:
      "Scholarship operations require structured submissions, review handoffs, accounting visibility, and administrator oversight.",
    solution:
      "Built a multi-role portal with OAuth login, role-specific screens, Django APIs, and PostgreSQL-backed application workflows.",
    impact: [
      "Replaces scattered manual review steps with role-aware product flows.",
      "Keeps student, reviewer, accountant, and admin needs separated.",
      "Supports institutional login expectations through Google and Microsoft OAuth.",
    ],
    metrics: [
      { label: "Roles", value: "4 workflows" },
      { label: "OAuth", value: "Google/MSAL" },
      { label: "Data", value: "PostgreSQL" },
    ],
    previewKind: "portal",
    accent: "#2563eb",
  },
  {
    name: "Jumpfast",
    description:
      "Production-ready modular Django starter with JWT, Google OAuth, magic links, OTP, 199+ tests, and reusable git submodules.",
    tags: ["Open Source", "Backend"],
    stack: ["Django", "DRF", "Redis", "Celery", "PostgreSQL", "pytest"],
    role: "Open-source starter architecture, reusable backend modules, auth systems, and test coverage.",
    problem:
      "Starting every Django product from scratch wastes time and often repeats auth, email, async, and deployment foundations.",
    solution:
      "Created a modular Django starter with reusable submodules, production auth patterns, async workers, and a substantial pytest suite.",
    impact: [
      "Speeds up new backend product starts with battle-tested foundations.",
      "Keeps common auth flows reusable across projects.",
      "Encourages production habits through tests and modular boundaries.",
    ],
    metrics: [
      { label: "Tests", value: "199+" },
      { label: "Auth", value: "JWT/OAuth/OTP" },
      { label: "Async", value: "Celery + Redis" },
    ],
    previewKind: "starter",
    accent: "#d97706",
  },
];
