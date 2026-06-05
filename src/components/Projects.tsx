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
