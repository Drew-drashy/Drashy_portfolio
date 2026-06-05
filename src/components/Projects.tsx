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
