# Story Scroll Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the portfolio into a chapter-based scroll narrative with cinematic chapter headers, a sticky dot nav, and scroll-triggered content reveals.

**Architecture:** Three new components (ChapterHeader, ChapterDivider, ChapterDotNav) are inserted around existing section content. Existing Framer Motion animations are preserved. ChapterDotNav uses IntersectionObserver to track the active chapter.

**Tech Stack:** Next.js 16, Tailwind v4, TypeScript, Framer Motion v12 (already installed)

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `src/components/ChapterHeader.tsx` | Create | Dark full-width chapter title bar with watermark number |
| `src/components/ChapterDivider.tsx` | Create | Thin animated separator between chapters |
| `src/components/ChapterDotNav.tsx` | Create | Sticky right-edge dot navigation with IntersectionObserver |
| `src/components/Hero.tsx` | Modify | Add `id="chapter-0"` to section |
| `src/components/About.tsx` | Modify | Wrap with ChapterDivider + ChapterHeader |
| `src/components/Experience.tsx` | Modify | Wrap with ChapterDivider + ChapterHeader |
| `src/components/Projects.tsx` | Modify | Wrap with ChapterDivider + ChapterHeader |
| `src/components/NpmPackage.tsx` | Modify | Wrap with ChapterDivider + ChapterHeader |
| `src/components/Contact.tsx` | Modify | Wrap with ChapterDivider + ChapterHeader |
| `src/app/page.tsx` | Modify | Add ChapterDotNav |

---

### Task 1: ChapterHeader component

**Files:**
- Create: `src/components/ChapterHeader.tsx`

- [ ] **Step 1: Create `src/components/ChapterHeader.tsx`**

```typescript
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
  number: string;
  title: string;
  subtitle?: string;
}

export default function ChapterHeader({ number, title, subtitle }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden py-16 px-6"
      style={{ background: "#0f0f13" }}
    >
      {/* Watermark number */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.05 } : { opacity: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        aria-hidden
        className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-white select-none pointer-events-none"
        style={{ fontSize: "18vw", lineHeight: 1 }}
      >
        {number}
      </motion.span>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3"
        >
          Chapter {number}
        </motion.p>

        <motion.h2
          initial={{ x: -60, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: -60, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-4xl sm:text-5xl font-black text-white tracking-tight"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
            className="mt-3 text-gray-400 text-base max-w-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/ChapterHeader.tsx
git commit -m "feat: add ChapterHeader component"
```

---

### Task 2: ChapterDivider component

**Files:**
- Create: `src/components/ChapterDivider.tsx`

- [ ] **Step 1: Create `src/components/ChapterDivider.tsx`**

```typescript
"use client";

import { motion } from "framer-motion";

interface Props {
  nextNumber: string;
}

export default function ChapterDivider({ nextNumber }: Props) {
  return (
    <div className="relative flex items-center px-6 py-6 max-w-5xl mx-auto">
      {/* Animated line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 h-px origin-left"
        style={{ background: "linear-gradient(to right, #6366f1, transparent)" }}
      />

      {/* Next chapter label */}
      <motion.span
        initial={{ opacity: 0, x: 10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
        className="ml-4 text-xs font-bold text-indigo-400 uppercase tracking-widest whitespace-nowrap"
      >
        {nextNumber}
      </motion.span>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/ChapterDivider.tsx
git commit -m "feat: add ChapterDivider component"
```

---

### Task 3: ChapterDotNav component

**Files:**
- Create: `src/components/ChapterDotNav.tsx`

- [ ] **Step 1: Create `src/components/ChapterDotNav.tsx`**

```typescript
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const chapters = [
  { id: "chapter-0", label: "Intro" },
  { id: "chapter-1", label: "The Builder" },
  { id: "chapter-2", label: "The Journey" },
  { id: "chapter-3", label: "The Work" },
  { id: "chapter-4", label: "Open Source" },
  { id: "chapter-5", label: "Let's Build" },
];

export default function ChapterDotNav() {
  const [active, setActive] = useState("chapter-0");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    chapters.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 hidden lg:flex">
      {chapters.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          title={label}
          className="group relative flex items-center justify-end"
        >
          {/* Tooltip */}
          <span className="absolute right-6 text-xs font-medium text-gray-500 bg-white/80 backdrop-blur px-2 py-0.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm pointer-events-none">
            {label}
          </span>

          {/* Dot */}
          <motion.div
            animate={
              active === id
                ? { width: 10, height: 10, backgroundColor: "#6366f1" }
                : { width: 6, height: 6, backgroundColor: "#d1d5db" }
            }
            transition={{ duration: 0.25 }}
            className="rounded-full"
          />
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/ChapterDotNav.tsx
git commit -m "feat: add ChapterDotNav with IntersectionObserver"
```

---

### Task 4: Update Hero + page.tsx

**Files:**
- Modify: `src/components/Hero.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Add `id="chapter-0"` to the section in `src/components/Hero.tsx`**

Find this line:
```typescript
    <section className="min-h-screen flex items-center px-6 pt-20 max-w-5xl mx-auto relative overflow-hidden">
```

Replace with:
```typescript
    <section id="chapter-0" className="min-h-screen flex items-center px-6 pt-20 max-w-5xl mx-auto relative overflow-hidden">
```

- [ ] **Step 2: Replace `src/app/page.tsx` entirely**

```typescript
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import NpmPackage from "@/components/NpmPackage";
import Contact from "@/components/Contact";
import ChapterDotNav from "@/components/ChapterDotNav";

export default function Home() {
  return (
    <>
      <Navbar />
      <ChapterDotNav />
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

- [ ] **Step 3: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/Hero.tsx src/app/page.tsx
git commit -m "feat: add chapter-0 id to hero, add ChapterDotNav to page"
```

---

### Task 5: Update About.tsx

**Files:**
- Modify: `src/components/About.tsx`

- [ ] **Step 1: Replace entire `src/components/About.tsx`**

```typescript
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

const stack = [
  "React Native", "Expo", "Django", "DRF", "Node.js",
  "Kotlin", "Jetpack Compose", "Next.js", "TypeScript",
  "PostgreSQL", "Redis", "Celery", "WebSockets", "REST APIs",
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="chapter-1">
      <ChapterDivider nextNumber="Chapter 01" />
      <ChapterHeader
        number="01"
        title="The Builder"
        subtitle="Shipping real products across mobile, backend, and beyond."
      />

      <div ref={ref} className="py-24 px-6 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            {[
              "I'm a full-stack developer with a focus on shipping real products — mobile apps, REST APIs, and voice-powered systems. I work across the entire stack, from Jetpack Compose on Android to Django backends and React Native cross-platform apps.",
              "I'm currently building voice call agent systems and CRM tooling for a California-based real estate startup. I also take on freelance projects — community platforms, learning apps, and scholarship portals — delivered end to end.",
              "I care about code that's modular, tested, and deployable without heroics. I've published an open-source npm package and maintain Jumpfast, a production-ready Django starter kit used across my projects.",
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                className="text-gray-600 leading-relaxed"
              >
                {text}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {stack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.04, ease: "easeOut" }}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:border-indigo-400 hover:text-indigo-600 transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/About.tsx
git commit -m "feat: add chapter structure to About section"
```

---

### Task 6: Update Experience.tsx

**Files:**
- Modify: `src/components/Experience.tsx`

- [ ] **Step 1: Replace entire `src/components/Experience.tsx`**

```typescript
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/data/experience";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="chapter-2">
      <ChapterDivider nextNumber="Chapter 02" />
      <ChapterHeader
        number="02"
        title="The Journey"
        subtitle="Where I've worked and what I've shipped."
      />

      <div ref={ref} className="py-24 px-6 max-w-5xl mx-auto">
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200 ml-4 hidden sm:block" />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.period}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.15, ease: "easeOut" }}
                className="sm:pl-12 relative"
              >
                <div className="absolute left-0 top-1 w-8 h-8 bg-indigo-600 rounded-full hidden sm:flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                <div
                  className="rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300"
                  style={{
                    background: "rgba(255,255,255,0.5)",
                    backdropFilter: "blur(16px) saturate(160%)",
                    WebkitBackdropFilter: "blur(16px) saturate(160%)",
                    border: "1px solid rgba(255,255,255,0.75)",
                    boxShadow: "0 8px 32px rgba(99,102,241,0.08)",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/Experience.tsx
git commit -m "feat: add chapter structure to Experience section"
```

---

### Task 7: Update Projects.tsx

**Files:**
- Modify: `src/components/Projects.tsx`

- [ ] **Step 1: Replace entire `src/components/Projects.tsx`**

```typescript
"use client";

import { useState } from "react";
import { projects, Tag } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";
import { motion } from "framer-motion";

const allTags: Tag[] = ["Mobile", "Backend", "Web", "Open Source"];

export default function Projects() {
  const [activeTag, setActiveTag] = useState<Tag | "All">("All");

  const filtered =
    activeTag === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeTag));

  return (
    <section id="chapter-3">
      <ChapterDivider nextNumber="Chapter 03" />
      <ChapterHeader
        number="03"
        title="The Work"
        subtitle="Apps, platforms, and tools built from scratch."
      />

      <div className="py-24 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {(["All", ...allTags] as const).map((tag) => (
            <motion.button
              key={tag}
              onClick={() => setActiveTag(tag)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                activeTag === tag
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600"
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/Projects.tsx
git commit -m "feat: add chapter structure to Projects section"
```

---

### Task 8: Update NpmPackage.tsx

**Files:**
- Modify: `src/components/NpmPackage.tsx`

- [ ] **Step 1: Replace entire `src/components/NpmPackage.tsx`**

```typescript
"use client";

import { motion } from "framer-motion";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

export default function NpmPackage() {
  return (
    <section id="chapter-4">
      <ChapterDivider nextNumber="Chapter 04" />
      <ChapterHeader
        number="04"
        title="Open Source"
        subtitle="Building in public, giving back to the community."
      />

      <div className="py-24 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          style={{
            background: "rgba(255,255,255,0.4)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: "0 8px 40px rgba(99,102,241,0.12)",
          }}
        >
          <div className="flex-1">
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">
              npm package
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              react-native-places-autocomplete-lite
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              A lightweight Google Places Autocomplete component for React
              Native — zero heavy dependencies, fully typed, drop-in ready.
            </p>
            <div className="flex flex-wrap gap-3">
              <motion.a
                href="https://www.npmjs.com/package/react-native-places-autocomplete-lite"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                View on npm →
              </motion.a>
              <motion.a
                href="https://github.com/Drew-drashy"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors"
              >
                GitHub
              </motion.a>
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
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/NpmPackage.tsx
git commit -m "feat: add chapter structure to NpmPackage section"
```

---

### Task 9: Update Contact.tsx

**Files:**
- Modify: `src/components/Contact.tsx`

- [ ] **Step 1: Replace entire `src/components/Contact.tsx`**

```typescript
"use client";

import { motion } from "framer-motion";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

export default function Contact() {
  return (
    <section id="chapter-5">
      <ChapterDivider nextNumber="Chapter 05" />
      <ChapterHeader
        number="05"
        title="Let's Build"
        subtitle="Open to roles, freelance, and interesting conversations."
      />

      <div className="py-24 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-gray-600 mb-10 max-w-md mx-auto">
            Drop me a line — I respond fast.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="mailto:drashysesodia110053@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              drashysesodia110053@gmail.com
            </motion.a>
            <motion.a
              href="https://github.com/Drew-drashy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              GitHub
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/drashysesodia/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              LinkedIn
            </motion.a>
          </div>
          <p className="text-gray-400 text-sm mt-16">
            Built with Next.js · Drashy Sesodia · 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build passes**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
npm run build 2>&1 | tail -10
```

Expected: `○ /` with no errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/drashysesodia/Desktop/Portfolio
git add src/components/Contact.tsx
git commit -m "feat: add chapter structure to Contact section — story scroll complete"
```

---

## Self-Review

**Spec coverage:**
- ✅ ChapterHeader (watermark number, title slide-in, subtitle) — Task 1
- ✅ ChapterDivider (animated line + chapter label) — Task 2
- ✅ ChapterDotNav (sticky right dots, IntersectionObserver, tooltip, click-to-scroll) — Task 3
- ✅ Hero gets `id="chapter-0"` — Task 4
- ✅ All 5 content sections wrapped with ChapterDivider + ChapterHeader + `id="chapter-N"` — Tasks 5–9
- ✅ ChapterDotNav added to page.tsx — Task 4
- ✅ Content stagger animations preserved in all sections

**Placeholder scan:** None. All code is complete.

**Type consistency:** `ChapterHeader` props `{ number, title, subtitle? }` used identically in Tasks 5–9. `ChapterDivider` prop `{ nextNumber }` used identically in Tasks 5–9.
