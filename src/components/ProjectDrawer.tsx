"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

type ProjectDrawerProps = {
  project: Project;
  onClose: () => void;
};

type DrawerTab = "Overview" | "Build" | "Impact";

const tabs: DrawerTab[] = ["Overview", "Build", "Impact"];

const previewDetails: Record<
  Project["previewKind"],
  { title: string; primary: string; secondary: string; status: string }
> = {
  video: {
    title: "Creator channel",
    primary: "Uploading video asset",
    secondary: "Playlist and watchlist states synced",
    status: "Streaming UI",
  },
  map: {
    title: "Live route",
    primary: "Employee session active",
    secondary: "Geofence and manager view updated",
    status: "Realtime GPS",
  },
  directory: {
    title: "Community record",
    primary: "Search, profile, and listing data",
    secondary: "People, places, and businesses connected",
    status: "Directory app",
  },
  learning: {
    title: "Course module",
    primary: "Native Android course flow",
    secondary: "JWT and Google Sign-In ready",
    status: "Learning app",
  },
  quiz: {
    title: "Live quiz room",
    primary: "Teacher control event sent",
    secondary: "Scores updating over WebSockets",
    status: "Classroom sync",
  },
  portal: {
    title: "Review workflow",
    primary: "Application routed by role",
    secondary: "Student, reviewer, accountant, admin",
    status: "Multi-role portal",
  },
  starter: {
    title: "Backend starter",
    primary: "Auth modules and async jobs ready",
    secondary: "Reusable Django foundations",
    status: "Open source kit",
  },
  workspace: {
    title: "Agency workspace",
    primary: "Meeting decisions converted to tickets",
    secondary: "Owners, ETAs, and stakeholders stay aligned",
    status: "AI project ops",
  },
};

function ProjectPreview({ project }: { project: Project }) {
  const details = previewDetails[project.previewKind];
  const rows = useMemo(() => project.stack.slice(0, 5), [project.stack]);

  return (
    <div
      className="rounded-lg border p-4"
      style={{
        borderColor: `${project.accent}33`,
        background: `${project.accent}0f`,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
            {details.status}
          </p>
          <h3 className="mt-1 text-lg font-bold text-gray-950">{details.title}</h3>
        </div>
        <span
          className="rounded-full px-3 py-1 text-xs font-bold text-white"
          style={{ background: project.accent }}
        >
          {project.tags[0]}
        </span>
      </div>

      <div className="relative mt-5 min-h-[210px] overflow-hidden rounded-lg border border-white/80 bg-white/80 p-4 shadow-inner">
        <div className="absolute inset-x-0 top-0 h-10 border-b border-gray-100 bg-white/70" />
        <div className="relative z-10 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>

        <div className="relative z-10 mt-8 grid gap-4 sm:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-3">
            <div className="h-3 w-3/4 rounded-full bg-gray-200" />
            <div className="h-3 w-1/2 rounded-full bg-gray-100" />
            <div
              className="mt-5 rounded-lg border p-3"
              style={{ borderColor: `${project.accent}33`, background: `${project.accent}12` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-gray-500">{details.primary}</span>
                <motion.span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: project.accent }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">{details.secondary}</p>
            </div>
          </div>

          <div className="relative min-h-[128px] rounded-lg border border-gray-100 bg-gray-50 p-3">
            <div
              className="absolute left-6 right-6 top-1/2 h-px"
              style={{ background: `${project.accent}55` }}
            />
            {[0, 1, 2, 3].map((item) => (
              <motion.span
                key={item}
                className="absolute h-4 w-4 rounded-full border-2 border-white shadow-sm"
                style={{
                  background: item % 2 === 0 ? project.accent : "#111827",
                  left: `${16 + item * 22}%`,
                  top: `${item % 2 === 0 ? 36 : 58}%`,
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: item * 0.16,
                  ease: "easeInOut",
                }}
              />
            ))}
            <motion.span
              className="absolute h-3 w-3 rounded-full"
              style={{ background: project.accent, left: "16%", top: "48%" }}
              animate={{ left: ["16%", "78%", "16%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap gap-2">
          {rows.map((item) => (
            <span
              key={item}
              className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-600"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>("Overview");

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        aria-label="Close project case study"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-gray-950/35 backdrop-blur-sm"
      />

      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-drawer-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute right-0 top-0 h-full w-full max-w-2xl overflow-y-auto border-l border-white/80 bg-white p-5 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Case study
            </p>
            <h2 id="project-drawer-title" className="mt-1 text-3xl font-bold text-gray-950">
              {project.name}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600">
              {project.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-bold text-gray-500 transition-colors hover:border-gray-900 hover:text-gray-950"
          >
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                {metric.label}
              </p>
              <p className="mt-1 text-sm font-bold text-gray-950">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <ProjectPreview project={project} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 px-3 py-2 text-sm font-bold transition-colors ${
                activeTab === tab
                  ? "border-gray-950 text-gray-950"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {activeTab === "Overview" && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Problem
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{project.problem}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{project.solution}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Role</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{project.role}</p>
              </div>
            </div>
          )}

          {activeTab === "Build" && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-3 py-1.5 text-sm font-semibold"
                    style={{
                      borderColor: `${project.accent}33`,
                      background: `${project.accent}10`,
                      color: project.accent,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-gray-600">{project.solution}</p>
            </div>
          )}

          {activeTab === "Impact" && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                What it proves
              </p>
              <ul className="mt-3 space-y-3">
                {project.impact.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ background: project.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-gray-950 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700"
                    >
                      {project.liveLabel ?? "Live project"}
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-bold text-gray-700 transition-colors hover:border-gray-900 hover:text-gray-950"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.aside>
    </motion.div>
  );
}
