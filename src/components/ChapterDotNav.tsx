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
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 hidden lg:flex">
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
