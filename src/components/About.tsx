"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

const stack = [
  "React", "AWS", "MYSQL", "NOSQL","MongoDB", "GraphQL", "Apollo", "Tailwind CSS", "HTML", "CSS",
  "React Native", "Expo", "Django", "DRF", "Node.js",
  "Kotlin", "Jetpack Compose", "Next.js", "TypeScript",
  "PostgreSQL", "Redis", "Celery", "WebSockets", "REST APIs", "JWT Auth", "Git", "GitHub Actions", "Docker", "Nginx", "Linux","CI/CD"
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
