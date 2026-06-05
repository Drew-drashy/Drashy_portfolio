# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a clean, minimal single-page portfolio for Drashy Sesodia using Next.js 15, Tailwind CSS, and TypeScript, deployed to Vercel.

**Architecture:** Single-page app with scroll-based navigation. All content is static and stored in `/data` files. Components are independent and assembled in `app/page.tsx`. No CMS, no dark mode, no blog — pure presentation.

**Tech Stack:** Next.js 15 (App Router), Tailwind CSS v3, TypeScript, Inter font (Google Fonts via next/font)

---

## File Map

| File | Responsibility |
|---|---|
| `app/layout.tsx` | Root layout, Inter font, metadata (title, description, OG) |
| `app/page.tsx` | Assembles all sections in order |
| `app/globals.css` | Tailwind directives + scroll-behavior: smooth |
| `components/Navbar.tsx` | Sticky nav with frosted glass, anchor links |
| `components/Hero.tsx` | Name, role, tagline, CTA buttons |
| `components/About.tsx` | Bio paragraph + tech stack badge grid |
| `components/Experience.tsx` | Two timeline cards |
| `components/Projects.tsx` | Filter tabs + project card grid |
| `components/ProjectCard.tsx` | Reusable card: name, description, badges, link |
| `components/NpmPackage.tsx` | Standalone highlight card for npm package |
| `components/Contact.tsx` | Email + GitHub + LinkedIn icon strip |
| `data/projects.ts` | Array of project objects with metadata |
| `data/experience.ts` | Array of experience objects |

---

### Task 1: Bootstrap Next.js 15 project

**Files:**
- Create: entire project scaffold via CLI

- [ ] **Step 1: Initialize project**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir no --import-alias "@/*"
```
When prompted: say yes to all defaults.

- [ ] **Step 2: Verify it runs**

```bash
npm run dev
```
Expected: Server starts at http://localhost:3000 with default Next.js page.

- [ ] **Step 3: Add smooth scroll to globals.css**

Replace the contents of `app/globals.css` with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 4: Commit**

```bash
git init
git add .
git commit -m "feat: bootstrap Next.js 15 + Tailwind portfolio"
```

---

### Task 2: Set up data files

**Files:**
- Create: `data/projects.ts`
- Create: `data/experience.ts`

- [ ] **Step 1: Create `data/projects.ts`**

```typescript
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
```

- [ ] **Step 2: Create `data/experience.ts`**

```typescript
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
```

- [ ] **Step 3: Commit**

```bash
git add data/
git commit -m "feat: add project and experience data"
```

---

### Task 3: Root layout + metadata

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace `app/layout.tsx`**

```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Drashy Sesodia — Full-Stack Developer",
  description:
    "Full-stack developer building mobile apps, APIs, and voice systems. React Native, Django, Kotlin, Next.js.",
  openGraph: {
    title: "Drashy Sesodia — Full-Stack Developer",
    description:
      "Full-stack developer building mobile apps, APIs, and voice systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#FAFAFA] text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add root layout with Inter font and metadata"
```

---

### Task 4: Navbar component

**Files:**
- Create: `components/Navbar.tsx`

- [ ] **Step 1: Create `components/Navbar.tsx`**

```typescript
"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-bold text-lg tracking-tight text-gray-900">
          DS
        </span>
        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/Navbar.tsx
git commit -m "feat: add sticky frosted-glass navbar"
```

---

### Task 5: Hero section

**Files:**
- Create: `components/Hero.tsx`

- [ ] **Step 1: Create `components/Hero.tsx`**

```typescript
export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-20 px-6 max-w-5xl mx-auto">
      <p className="text-indigo-600 font-semibold text-sm tracking-widest uppercase mb-4">
        Hey, I&apos;m
      </p>
      <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-gray-900 leading-tight mb-4">
        Drashy Sesodia
      </h1>
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-500 mb-6">
        Full-Stack Developer
      </h2>
      <p className="text-lg text-gray-600 max-w-xl mb-10 leading-relaxed">
        I build mobile apps, APIs, and voice systems that actually ship —
        across React Native, Django, Kotlin, and Next.js.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          View Work ↓
        </a>
        <a
          href="https://github.com/Drew-drashy"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/drashysesodia/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Wire into `app/page.tsx` temporarily to preview**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Run dev server and verify hero looks correct**

```bash
npm run dev
```
Open http://localhost:3000 — should show name, role, tagline, 3 buttons.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: add hero section"
```

---

### Task 6: About section

**Files:**
- Create: `components/About.tsx`

- [ ] **Step 1: Create `components/About.tsx`**

```typescript
const stack = [
  "React Native",
  "Expo",
  "Django",
  "DRF",
  "Kotlin",
  "Jetpack Compose",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Redis",
  "Celery",
  "WebSockets",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">About</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            I&apos;m a full-stack developer with a focus on shipping real
            products — mobile apps, REST APIs, and voice-powered systems.
            I work across the entire stack, from Jetpack Compose on Android
            to Django backends and React Native cross-platform apps.
          </p>
          <p>
            I&apos;m currently building voice call agent systems and CRM
            tooling for a California-based real estate startup. I also
            take on freelance projects — community platforms, learning
            apps, and scholarship portals — delivered end to end.
          </p>
          <p>
            I care about code that&apos;s modular, tested, and deployable
            without heroics. I&apos;ve published an open-source npm package
            and maintain Jumpfast, a production-ready Django starter kit
            used across my projects.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add About to `app/page.tsx`**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/About.tsx app/page.tsx
git commit -m "feat: add about section with bio and tech stack badges"
```

---

### Task 7: Experience section

**Files:**
- Create: `components/Experience.tsx`

- [ ] **Step 1: Create `components/Experience.tsx`**

```typescript
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-12">Experience</h2>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200 ml-4 hidden sm:block" />
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.role + exp.period}
              className="sm:pl-12 relative"
            >
              <div className="absolute left-0 top-1 w-8 h-8 bg-indigo-600 rounded-full hidden sm:flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-gray-500">{exp.type}</p>
                  </div>
                  <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{exp.description}</p>
                <ul className="space-y-1">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-indigo-500 mt-0.5">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Experience to `app/page.tsx`**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/Experience.tsx app/page.tsx
git commit -m "feat: add experience timeline section"
```

---

### Task 8: ProjectCard + Projects section

**Files:**
- Create: `components/ProjectCard.tsx`
- Create: `components/Projects.tsx`

- [ ] **Step 1: Create `components/ProjectCard.tsx`**

```typescript
import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          View on GitHub →
        </a>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/Projects.tsx`**

```typescript
"use client";

import { useState } from "react";
import { projects, Tag } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const allTags: Tag[] = ["Mobile", "Backend", "Web", "Open Source"];

export default function Projects() {
  const [activeTag, setActiveTag] = useState<Tag | "All">("All");

  const filtered =
    activeTag === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeTag));

  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Projects</h2>
      <div className="flex flex-wrap gap-2 mb-10">
        {(["All", ...allTags] as const).map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              activeTag === tag
                ? "bg-indigo-600 text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add Projects to `app/page.tsx`**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
      </main>
    </>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add components/ProjectCard.tsx components/Projects.tsx app/page.tsx
git commit -m "feat: add projects grid with tag filter"
```

---

### Task 9: NPM package highlight

**Files:**
- Create: `components/NpmPackage.tsx`

- [ ] **Step 1: Create `components/NpmPackage.tsx`**

```typescript
export default function NpmPackage() {
  return (
    <section className="py-16 px-6 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="flex-1">
          <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">
            Open Source · npm package
          </p>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            react-native-places-autocomplete-lite
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            A lightweight Google Places Autocomplete component for React
            Native — zero heavy dependencies, fully typed, drop-in ready.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.npmjs.com/package/react-native-places-autocomplete-lite"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              View on npm →
            </a>
            <a
              href="https://github.com/Drew-drashy"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="bg-white border border-indigo-100 rounded-xl px-5 py-4 text-center shadow-sm min-w-[120px]">
          <p className="text-xs text-gray-400 font-medium mb-1">Package</p>
          <img
            src="https://img.shields.io/npm/v/react-native-places-autocomplete-lite?style=flat-square&color=6366F1&labelColor=EEF2FF"
            alt="npm version"
            className="mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add NpmPackage to `app/page.tsx`**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import NpmPackage from "@/components/NpmPackage";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <NpmPackage />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/NpmPackage.tsx app/page.tsx
git commit -m "feat: add npm package highlight card"
```

---

### Task 10: Contact section + final page assembly

**Files:**
- Create: `components/Contact.tsx`
- Modify: `app/page.tsx` (final assembly)

- [ ] **Step 1: Create `components/Contact.tsx`**

```typescript
export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in touch</h2>
      <p className="text-gray-600 mb-10 max-w-md mx-auto">
        Open to full-time roles, freelance projects, and interesting
        conversations. Drop me a line.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="mailto:drashysesodia110053@gmail.com"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          drashysesodia110053@gmail.com
        </a>
        <a
          href="https://github.com/Drew-drashy"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/drashysesodia/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
        >
          LinkedIn
        </a>
      </div>
      <p className="text-gray-400 text-sm mt-16">
        Built with Next.js · Drashy Sesodia · 2026
      </p>
    </section>
  );
}
```

- [ ] **Step 2: Final `app/page.tsx`**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import NpmPackage from "@/components/NpmPackage";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <NpmPackage />
        <Contact />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Run full build to verify no TypeScript/lint errors**

```bash
npm run build
```
Expected: `✓ Compiled successfully` with no errors.

- [ ] **Step 4: Commit**

```bash
git add components/Contact.tsx app/page.tsx
git commit -m "feat: add contact section and complete page assembly"
```

---

### Task 11: Vercel deployment

**Files:**
- Create: `vercel.json` (optional, for config)

- [ ] **Step 1: Push to GitHub**

Create a new repo named `portfolio` on GitHub (via browser), then:
```bash
git remote add origin https://github.com/Drew-drashy/portfolio.git
git branch -M main
git push -u origin main
```

- [ ] **Step 2: Connect to Vercel**

1. Go to https://vercel.com/new
2. Import the `portfolio` repo
3. Keep all defaults (Next.js auto-detected)
4. Click Deploy

- [ ] **Step 3: Verify live URL**

Vercel will provide a URL like `https://portfolio-drashysesodia.vercel.app`. Open it and verify all sections render, nav links scroll correctly, and filter buttons work.

---

## Self-Review

**Spec coverage check:**
- ✅ Hero (name, role, tagline, CTAs) — Task 5
- ✅ About (bio + tech stack) — Task 6
- ✅ Experience (two timeline cards, no company names) — Task 7
- ✅ Projects (cards with filter) — Task 8
- ✅ NPM package highlight — Task 9
- ✅ Contact (email + GitHub + LinkedIn) — Task 10
- ✅ Sticky frosted glass navbar — Task 4
- ✅ Indigo accent, Inter font, #FAFAFA bg — Task 3
- ✅ Vercel deployment — Task 11

**Placeholder scan:** None found. All code is complete.

**Type consistency:** `Project` and `Tag` types defined in `data/projects.ts` and imported in `ProjectCard.tsx` and `Projects.tsx`. `Experience` type defined in `data/experience.ts` and imported in `Experience.tsx`. All consistent.
