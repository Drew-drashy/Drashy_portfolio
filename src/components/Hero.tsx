"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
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

export default function Hero() {
  return (
    <section id="chapter-0" className="min-h-screen flex items-center px-6 pt-20 max-w-5xl mx-auto relative overflow-hidden">
      {/* Subtle gradient orb background */}
      <div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Left: text content */}
      <motion.div
        className="flex-1 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="text-indigo-600 font-semibold text-sm tracking-widest uppercase mb-4"
        >
          Hey, I&apos;m
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-6xl sm:text-7xl font-bold tracking-tight text-gray-900 leading-tight mb-4"
        >
          Drashy Sesodia
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl font-semibold mb-6"
          style={{
            background: "linear-gradient(135deg, #6366F1 0%, #8b5cf6 50%, #06b6d4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Full-Stack Developer
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 max-w-xl mb-10 leading-relaxed"
        >
          I build mobile apps, APIs, and voice systems that actually ship —
          across React Native, Django, Kotlin, and Next.js.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            View Work ↓
          </motion.a>
          <motion.a
            href="https://github.com/Drew-drashy"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
          >
            GitHub
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/drashysesodia/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
          >
            LinkedIn
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Right: 3D scene */}
      <motion.div
        className="hidden lg:flex flex-1 h-[520px] items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
      >
        <HeroScene />
      </motion.div>
    </section>
  );
}
