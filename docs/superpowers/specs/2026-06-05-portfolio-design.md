# Portfolio Design Spec — Drashy Sesodia

**Date:** 2026-06-05  
**Stack:** Next.js 15 (App Router) + Tailwind CSS + TypeScript  
**Deployment:** Vercel

---

## Visual Language

- Background: `#FAFAFA` (warm off-white)
- Accent: Electric indigo `#6366F1`
- Typography: `Inter` — bold 7xl headings, regular body
- Cards: white, `shadow-sm`, 1px border `#E5E7EB`, hover lift
- Nav: sticky top, frosted glass blur, logo left / anchor links right

---

## Page Sections

### 1. Hero
- Name: **Drashy Sesodia** (large, bold)
- Role: `Full-Stack Developer`
- Tagline: "I build mobile apps, APIs, and voice systems that actually ship."
- CTAs: `View Work ↓` (scroll anchor) + `GitHub` + `LinkedIn`

### 2. About
- 3–4 sentence bio
- Tech stack icon/badge grid: React Native, Django, Kotlin, Next.js, PostgreSQL, Redis, Celery, Jetpack Compose, Expo, TypeScript

### 3. Experience
Two timeline cards (no company names):
- **Full-time, California startup** — Voice call agent ecosystem, CRM for lead management, full-stack app development
- **Part-time remote** — Django backends, Kotlin Android apps, React Native mobile apps

### 4. Projects
8–10 cards, filterable by tag: `Mobile` `Backend` `Web` `Open Source`

| Project | Type | Stack |
|---|---|---|
| Employee GPS Tracker | Mobile | React Native, Expo, Socket.io, Google Maps |
| Dhancharcha | Mobile + Backend | Django, React Native, Expo, Razorpay |
| Jain Community Directory | Mobile + Backend | Django, React Native, Expo, Razorpay |
| Tifo Academy | Android + Backend | Kotlin, Jetpack Compose, Django |
| LectureSync | Web + Backend | Next.js, Django, WebSockets |
| RKMF Scholarship Portal | Web + Backend | Next.js, Django, Google OAuth |
| Jumpfast Django Template | Open Source / Backend | Django, DRF, Redis, Celery |

Each card: name, 1-line description, tech badges, GitHub link (if public).

### 5. NPM Package Highlight
Standalone card for `react-native-places-autocomplete-lite`:
- npm badge (weekly downloads)
- 1-line description
- Link to npmjs.com page

### 6. Contact
Simple strip: email (`drashysesodia110053@gmail.com`) + GitHub + LinkedIn icons

---

## File Structure

```
/app
  layout.tsx         — Inter font, metadata
  page.tsx           — assembles all sections
/components
  Navbar.tsx
  Hero.tsx
  About.tsx
  Experience.tsx
  Projects.tsx
  NpmPackage.tsx
  Contact.tsx
  ProjectCard.tsx    — reusable card
/data
  projects.ts        — project data array
  experience.ts      — experience data
```

---

## Out of Scope
- Blog
- Dark mode toggle
- CMS / dynamic data
- Resume PDF download (can add later)
