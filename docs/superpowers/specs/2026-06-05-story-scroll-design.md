# Story Scroll Portfolio — Design Spec

**Date:** 2026-06-05
**Approach:** Chapter-based scroll narrative using Framer Motion `useScroll` + `useInView`

---

## Chapters

| ID | Title | Existing Component |
|---|---|---|
| 0 | Hero (unchanged) | `Hero.tsx` |
| 1 | The Builder | `About.tsx` |
| 2 | The Journey | `Experience.tsx` |
| 3 | The Work | `Projects.tsx` |
| 4 | Open Source | `NpmPackage.tsx` |
| 5 | Let's Build | `Contact.tsx` |

---

## New Components

### `ChapterHeader.tsx`
Full-width dark bar for each chapter break.
- Props: `number: string`, `title: string`, `subtitle?: string`
- Background: `#0f0f13`
- Large watermark number behind title: `opacity: 0.04`, `~15vw` font size, parallax upward via `useTransform`
- Title slides in from `x: -60 → 0` on `useInView`
- Subtitle fades up 200ms after title

### `ChapterDotNav.tsx`
Sticky dot nav fixed on right edge.
- 6 dots (chapters 0–5)
- Active dot: expands + fills indigo-600
- Clicking dot: `document.getElementById('chapter-N').scrollIntoView({ behavior: 'smooth' })`
- Updates active state via `IntersectionObserver` watching each chapter section

### `ChapterDivider.tsx`
Thin separator between chapters.
- Full-width 1px indigo line
- Next chapter number fades in as you approach (`useInView`, margin: "-20%")

---

## Animation Mechanics

All scroll animations use Framer Motion `useInView` with `once: true` and `margin: "-80px"`.

**ChapterHeader:**
- Watermark number: `opacity 0 → 0.04` over 0.8s
- Title: `x: -60 → 0, opacity: 0 → 1` over 0.6s
- Subtitle: `y: 20 → 0, opacity: 0 → 1` over 0.5s, delay 0.2s

**Content blocks (paragraphs, cards, badges):**
- `y: 40 → 0, opacity: 0 → 1` over 0.6s
- Stagger: each block 0.1s after previous

**ChapterDivider:**
- Line: scaleX `0 → 1` from left, over 0.8s
- Number: `opacity: 0 → 0.5` over 0.4s, delay 0.4s

---

## Layout Changes

Each section gets a wrapping `<section id="chapter-N">` with the structure:
```
<ChapterDivider number="01" />   ← before each chapter (except hero)
<ChapterHeader number="01" title="The Builder" subtitle="..." />
<div className="py-24 px-6 max-w-5xl mx-auto">
  {/* existing content with stagger animations */}
</div>
```

Hero section gets `id="chapter-0"` added, no other changes.

---

## Files to Create/Modify

| File | Action |
|---|---|
| `src/components/ChapterHeader.tsx` | Create |
| `src/components/ChapterDotNav.tsx` | Create |
| `src/components/ChapterDivider.tsx` | Create |
| `src/components/About.tsx` | Add ChapterHeader + stagger animations |
| `src/components/Experience.tsx` | Add ChapterHeader + stagger animations |
| `src/components/Projects.tsx` | Add ChapterHeader + stagger animations |
| `src/components/NpmPackage.tsx` | Add ChapterHeader + stagger animations |
| `src/components/Contact.tsx` | Add ChapterHeader + stagger animations |
| `src/components/Hero.tsx` | Add `id="chapter-0"` |
| `src/app/page.tsx` | Add `ChapterDotNav` |

---

## Out of Scope
- Scroll-jacking / pinned sections
- GSAP
- Horizontal scroll
- Mobile-specific chapter transitions (responsive Tailwind handles layout)
