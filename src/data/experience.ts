export interface Experience {
  role: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    role: "Full-Stack Developer",
    type: "Full-time · Remote",
    period: "2024 – Present",
    description:
      "Building production systems for a California-based real estate startup.",
    highlights: [
      "Voice call agent ecosystem for automated lead qualification",
      "CRM system for lead management and pipeline tracking",
      "Full-stack mobile and web application development",
    ],
  },
  {
    role: "Software Developer",
    type: "Part-time · Remote",
    period: "2023 – 2024",
    description:
      "Delivered multiple client projects across mobile and backend stacks.",
    highlights: [
      "Django REST backends with JWT auth, Celery, and Redis",
      "Kotlin Android apps using Jetpack Compose",
      "React Native cross-platform mobile applications",
    ],
  },
];
