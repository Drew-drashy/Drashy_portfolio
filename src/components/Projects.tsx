"use client";

import { useEffect, useMemo, useState } from "react";
import { projects, type Project, type Tag } from "@/data/projects";
import {
  PROJECT_FILTER_EVENT,
  type ProjectFilter,
  type ProjectFilterDetail,
} from "@/data/portfolioEvents";
import ProjectCard from "@/components/ProjectCard";
import ProjectDrawer from "@/components/ProjectDrawer";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";
import { AnimatePresence, motion } from "framer-motion";

const allTags: Tag[] = ["Mobile", "Backend", "Web", "Open Source"];

export default function Projects() {
  const [activeTag, setActiveTag] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      activeTag === "All"
        ? projects
        : projects.filter((p) => p.tags.includes(activeTag)),
    [activeTag]
  );

  useEffect(() => {
    const handleProjectFilter = (event: Event) => {
      const detail = (event as CustomEvent<ProjectFilterDetail>).detail;
      if (!detail?.tag) return;

      setActiveTag(detail.tag);

      if (detail.openProject) {
        const match = projects.find((project) => project.name === detail.openProject);
        if (match) setSelectedProject(match);
      }
    };

    window.addEventListener(PROJECT_FILTER_EVENT, handleProjectFilter);

    return () => {
      window.removeEventListener(PROJECT_FILTER_EVENT, handleProjectFilter);
    };
  }, []);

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
          className="mb-10 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap gap-2">
            {(["All", ...allTags] as const).map((tag) => {
              const count =
                tag === "All"
                  ? projects.length
                  : projects.filter((project) => project.tags.includes(tag)).length;

              return (
                <motion.button
                  key={tag}
                  type="button"
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag(tag)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                    activeTag === tag
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-indigo-400 hover:text-indigo-600"
                  }`}
                >
                  {tag}
                  <span className="ml-2 opacity-70">{count}</span>
                </motion.button>
              );
            })}
          </div>
          <p className="text-sm font-medium text-gray-400">
            Showing {filtered.length} project{filtered.length === 1 ? "" : "s"}
          </p>
        </motion.div>
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i}
              onOpen={setSelectedProject}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDrawer
            key={selectedProject.name}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
