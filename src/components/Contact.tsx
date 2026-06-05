"use client";

import { motion } from "framer-motion";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

export default function Contact() {
  return (
    <section id="chapter-5">
      <ChapterDivider nextNumber="Chapter 05" />
      <ChapterHeader
        number="05"
        title="Let's Build"
        subtitle="Open to roles, freelance, and interesting conversations."
      />

      <div className="py-24 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-gray-600 mb-10 max-w-md mx-auto">
            Drop me a line — I respond fast.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="mailto:drashysesodia110053@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              drashysesodia110053@gmail.com
            </motion.a>
            <motion.a
              href="https://github.com/Drew-drashy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              GitHub
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/drashysesodia/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              LinkedIn
            </motion.a>
          </div>
          <p className="text-gray-400 text-sm mt-16">
            Built with Next.js · Drashy Sesodia · 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
