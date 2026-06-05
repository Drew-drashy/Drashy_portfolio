"use client";

import { motion } from "framer-motion";
import ChapterHeader from "@/components/ChapterHeader";
import ChapterDivider from "@/components/ChapterDivider";

export default function NpmPackage() {
  return (
    <section id="chapter-4">
      <ChapterDivider nextNumber="Chapter 04" />
      <ChapterHeader
        number="04"
        title="Open Source"
        subtitle="Building in public, giving back to the community."
      />

      <div className="py-24 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          style={{
            background: "rgba(255,255,255,0.4)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: "0 8px 40px rgba(99,102,241,0.12)",
          }}
        >
          <div className="flex-1">
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">
              npm package
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              react-native-places-autocomplete-lite
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              A lightweight Google Places Autocomplete component for React
              Native — zero heavy dependencies, fully typed, drop-in ready.
            </p>
            <div className="flex flex-wrap gap-3">
              <motion.a
                href="https://www.npmjs.com/package/react-native-places-autocomplete-lite"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                View on npm →
              </motion.a>
              <motion.a
                href="https://github.com/Drew-drashy"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors"
              >
                GitHub
              </motion.a>
            </div>
          </div>
          <div className="bg-white border border-indigo-100 rounded-xl px-5 py-4 text-center shadow-sm min-w-[120px]">
            <p className="text-xs text-gray-400 font-medium mb-1">Package</p>
            <img
              src="https://img.shields.io/npm/v/react-native-places-autocomplete-lite?style=flat-square&color=6366F1&labelColor=EEF2FF"
              alt="npm version"
              className="mx-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
