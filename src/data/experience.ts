export interface Experience {
  role: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    role: "EL-FI Homes [SDE-1]",
    type: "Full-time · Remote",
    period: "May 2025 – Present",
    description:
      "Building production systems for a California-based home electrification company.",
    highlights: [
      "Voice call agent ecosystem for automated lead qualification",
      "CRM system for lead management and pipeline tracking",
      "Full-stack mobile and web application development",
    ],
  },
  {
    role: "JumpFast Technologies [App Developer]",
    type: "Part-time · Remote",
    period: "Dec 2025 – Jun 2026",
    description:
      "Delivered multiple client projects across mobile and backend stacks.",
    highlights: [
      "Django REST backends with JWT auth, Celery, and Redis",
      "Kotlin Android apps using Jetpack Compose",
      "React Native cross-platform mobile applications",
    ],
  },
  {
    role: "Innovision AI [Full-stack Developer]",
    type: "Contract · Remote",
    period: "Dec 2024 – Jan 2025",
    description:
      "Worked across product UI and backend integration for AI-focused application workflows.",
    highlights: [
      "Built full-stack features with React, Node.js, and API-driven data flows",
      "Connected frontend screens to backend services and product logic",
      "Shipped quickly in a short-cycle startup environment",
    ],
  },
  {
    role: "EL-FI Homes [Software Developer]",
    type: "Internship · Remote",
    period: "Oct 2023 – Mar 2024",
    description:
      "Developed internal business tools and APIs for renewable energy and home electrification operations.",
    highlights: [
      "Created responsive admin panels for operational workflows",
      "Developed REST APIs for data capture, tracking, and internal automation",
      "Supported lead, project, and customer-management tooling",
    ],
  },
  {
    role: "IIIT Delhi [Research Intern]",
    type: "Research internship",
    period: "Oct 2023 – Dec 2023",
    description:
      "Research intern under Dr. Jaspreet Kaur Dhanjal at Indraprastha Institute of Information Technology, Delhi.",
    highlights: [
      "Worked with scripting and automation for research data workflows",
      "Applied Python, analytics, and computational problem-solving",
      "Strengthened foundations in research-oriented software development",
    ],
  },
];
