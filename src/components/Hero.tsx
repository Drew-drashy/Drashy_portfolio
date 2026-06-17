"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import {
  portfolioGraphNodes,
  type PortfolioGraphNode,
  type PortfolioGraphNodeId,
} from "@/data/portfolioGraph";
import { emitProjectFilter } from "@/data/portfolioEvents";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-lg border border-white/70 bg-white/40" />,
});

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const chapterNodeMap: Record<string, PortfolioGraphNodeId> = {
  "chapter-0": "builder",
  "chapter-1": "builder",
  "chapter-2": "systems",
  "chapter-3": "mobile",
  "chapter-4": "openSource",
};

function getGraphNode(id: PortfolioGraphNodeId) {
  return portfolioGraphNodes.find((node) => node.id === id) ?? portfolioGraphNodes[0];
}

function ActiveNodePanel({
  activeNode,
  onViewChapter,
  className,
}: {
  activeNode: PortfolioGraphNode;
  onViewChapter: () => void;
  className: string;
}) {
  return (
    <motion.div
      key={activeNode.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`rounded-lg border border-white/75 bg-white/85 p-4 shadow-xl shadow-slate-300/30 backdrop-blur-md ${className}`}
    >
      <div className="mb-2 flex items-center gap-3">
        <span
          className="h-3 w-3 rounded-full"
          style={{ background: activeNode.color }}
          aria-hidden
        />
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
          {activeNode.eyebrow}
        </p>
      </div>
      <h3 className="text-lg font-bold text-gray-950">{activeNode.label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{activeNode.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {activeNode.stats.map((stat) => (
          <span
            key={stat}
            className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-600"
          >
            {stat}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={onViewChapter}
        className="mt-4 rounded-lg bg-gray-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
      >
        {activeNode.actionLabel}
      </button>
    </motion.div>
  );
}

export default function Hero() {
  const [activeNodeId, setActiveNodeId] = useState<PortfolioGraphNodeId>("builder");
  const activeNode = useMemo(
    () => getGraphNode(activeNodeId),
    [activeNodeId]
  );

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    Object.entries(chapterNodeMap).forEach(([chapterId, nodeId]) => {
      const el = document.getElementById(chapterId);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveNodeId(nodeId);
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const syncProjectFilter = (node: PortfolioGraphNode) => {
    if (!node.projectFilter) return;
    emitProjectFilter({ tag: node.projectFilter });
  };

  const activateNode = (id: PortfolioGraphNodeId) => {
    const node = getGraphNode(id);
    setActiveNodeId(node.id);
    syncProjectFilter(node);
  };

  const viewActiveChapter = () => {
    syncProjectFilter(activeNode);
    scrollTo(activeNode.href);
  };

  return (
    <section
      id="chapter-0"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 overflow-hidden px-5 pb-16 pt-24 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)] lg:gap-12 lg:pt-20"
    >
      <motion.div
        className="relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-600"
        >
          Hey, I&apos;m
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="mb-4 text-5xl font-bold leading-tight tracking-tight text-gray-950 sm:text-7xl"
        >
          Drashy Sesodia
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="mb-6 text-2xl font-semibold text-cyan-700 sm:text-3xl"
        >
          Versatile Full-Stack Developer
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mb-8 max-w-xl text-lg leading-relaxed text-gray-600"
        >
          I understand business problems, engineer optimized solutions, and
          deliver measurable impact through mobile apps, web apps, APIs, voice systems,
          and user-focused product experiences.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
          <motion.a
            href="#chapter-3"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-indigo-700"
          >
            View Work
          </motion.a>
          <motion.a
            href="https://github.com/Drew-drashy"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition-colors hover:border-indigo-600 hover:text-indigo-600"
          >
            GitHub
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/drashysesodia/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition-colors hover:border-indigo-600 hover:text-indigo-600"
          >
            LinkedIn
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-8 grid max-w-xl gap-2 sm:grid-cols-2"
          role="tablist"
          aria-label="Portfolio areas"
        >
          {portfolioGraphNodes.map((node) => {
            const selected = activeNodeId === node.id;

            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => activateNode(node.id)}
                className={`rounded-lg border px-4 py-3 text-left transition-all ${
                  selected
                    ? "border-gray-900 bg-gray-950 text-white shadow-lg shadow-gray-300/40"
                    : "border-gray-200 bg-white/60 text-gray-700 hover:border-gray-400 hover:bg-white"
                }`}
              >
                <span
                  className="mb-2 block h-1.5 w-10 rounded-full"
                  style={{ background: node.color }}
                />
                <span className="block text-xs font-bold uppercase tracking-widest opacity-70">
                  {node.eyebrow}
                </span>
                <span className="mt-1 block text-sm font-bold">{node.label}</span>
              </button>
            );
          })}
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
      >
        <div className="relative h-[420px] min-h-[420px] sm:h-[500px] lg:h-[590px]">
          <div className="absolute inset-0 rounded-lg border border-white/70 bg-white/35 shadow-2xl shadow-slate-300/30 backdrop-blur-sm" />
          <div className="absolute inset-0">
            <HeroScene activeNodeId={activeNodeId} onNodeActivate={activateNode} />
          </div>

          <ActiveNodePanel
            activeNode={activeNode}
            onViewChapter={viewActiveChapter}
            className="absolute bottom-4 left-4 hidden w-[360px] sm:block"
          />
        </div>

        <ActiveNodePanel
          activeNode={activeNode}
          onViewChapter={viewActiveChapter}
          className="mt-3 sm:hidden"
        />
      </motion.div>
    </section>
  );
}
