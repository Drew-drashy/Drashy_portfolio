import type { ProjectFilter } from "@/data/portfolioEvents";

export type PortfolioGraphNodeId = "builder" | "mobile" | "systems" | "openSource";

export type PortfolioGraphNode = {
  id: PortfolioGraphNodeId;
  label: string;
  eyebrow: string;
  summary: string;
  href: string;
  color: string;
  nodeCount: number;
  seed: number;
  center: [number, number, number];
  stats: string[];
  actionLabel: string;
  projectFilter?: ProjectFilter;
};

export const portfolioGraphNodes: PortfolioGraphNode[] = [
  {
    id: "builder",
    label: "Builder Core",
    eyebrow: "Full stack",
    summary: "Django, Next.js, typed APIs, and production habits that hold the work together.",
    href: "#chapter-1",
    color: "#4f46e5",
    nodeCount: 9,
    seed: 11,
    center: [-1.85, 0.75, -0.45],
    stats: ["React", "Django", "TypeScript"],
    actionLabel: "Meet the builder",
    projectFilter: "All",
  },
  {
    id: "mobile",
    label: "Mobile Products",
    eyebrow: "Apps",
    summary: "React Native, Expo, Kotlin, GPS tracking, directories, learning apps, and field tools.",
    href: "#chapter-3",
    color: "#0891b2",
    nodeCount: 8,
    seed: 23,
    center: [1.75, 0.9, 0.15],
    stats: ["React Native", "Expo", "Kotlin"],
    actionLabel: "Explore mobile work",
    projectFilter: "Mobile",
  },
  {
    id: "systems",
    label: "Voice Systems",
    eyebrow: "Automation",
    summary: "Lead qualification flows, CRM tooling, WebSockets, Redis, Celery, and backend orchestration.",
    href: "#chapter-2",
    color: "#059669",
    nodeCount: 8,
    seed: 37,
    center: [-0.1, -1.45, -0.25],
    stats: ["CRM", "Voice agents", "Realtime"],
    actionLabel: "View systems journey",
    projectFilter: "Backend",
  },
  {
    id: "openSource",
    label: "Open Source",
    eyebrow: "Packages",
    summary: "Reusable Django foundations and a lightweight React Native Places autocomplete package.",
    href: "#chapter-4",
    color: "#d97706",
    nodeCount: 7,
    seed: 41,
    center: [2.15, -0.65, 0.9],
    stats: ["Jumpfast", "npm", "Reusable kits"],
    actionLabel: "Open source work",
    projectFilter: "Open Source",
  },
];
