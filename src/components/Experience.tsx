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
