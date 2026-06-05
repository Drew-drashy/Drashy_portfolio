export type Tag = "Mobile" | "Backend" | "Web" | "Open Source";

export interface Project {
  name: string;
  description: string;
  tags: Tag[];
  stack: string[];
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    name: "Employee GPS Tracker",
    description:
      "Real-time GPS-based employee work session tracking with geofencing, live location updates, and manager/employee role separation.",
    tags: ["Mobile"],
    stack: ["React Native", "Expo", "Socket.io", "Google Maps", "NativeWind"],
  },
  {
    name: "Dhancharcha",
    description:
      "Community directory app with OTP auth, business listings, announcements, and recurring subscription billing.",
    tags: ["Mobile", "Backend"],
    stack: ["Django", "DRF", "React Native", "Expo", "Razorpay", "PostgreSQL"],
  },
  {
    name: "Jain Community Directory",
    description:
      "Bilingual (English/Hindi) community directory with people search, business listings, family tree, and temple locator.",
    tags: ["Mobile", "Backend"],
    stack: ["Django", "DRF", "React Native", "Expo", "PostgreSQL"],
  },
  {
    name: "Tifo Academy",
    description:
      "English learning platform — modern Android app built in Jetpack Compose with course browsing, JWT auth, and Google Sign-In.",
    tags: ["Mobile", "Backend"],
    stack: ["Kotlin", "Jetpack Compose", "Django", "DRF", "PostgreSQL"],
  },
  {
    name: "LectureSync",
    description:
      "Kahoot-style live MCQ quiz platform with real-time WebSocket scoring, teacher control panel, and student participation app.",
    tags: ["Web", "Backend"],
    stack: ["Next.js", "Django", "WebSockets", "Redis", "Mantine UI"],
  },
  {
    name: "RKMF Scholarship Portal",
    description:
      "Multi-role scholarship management portal for students, reviewers, accountants, and admins with Google/Outlook OAuth.",
    tags: ["Web", "Backend"],
    stack: ["Next.js", "Django", "PostgreSQL", "Google OAuth", "Azure MSAL"],
  },
  {
    name: "Jumpfast",
    description:
      "Production-ready modular Django starter with JWT, Google OAuth, magic links, OTP, 199+ tests, and reusable git submodules.",
    tags: ["Open Source", "Backend"],
    stack: ["Django", "DRF", "Redis", "Celery", "PostgreSQL", "pytest"],
  },
];
