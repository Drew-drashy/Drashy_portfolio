"use client";

import { motion } from "framer-motion";

interface Props {
  nextNumber: string;
}

export default function ChapterDivider({ nextNumber }: Props) {
  return (
    <div className="relative flex items-center px-6 py-6 max-w-5xl mx-auto">
      {/* Animated line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 h-px origin-left"
        style={{ background: "linear-gradient(to right, #6366f1, transparent)" }}
      />

      {/* Next chapter label */}
      <motion.span
        initial={{ opacity: 0, x: 10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
        className="ml-4 text-xs font-bold text-indigo-400 uppercase tracking-widest whitespace-nowrap"
      >
        {nextNumber}
      </motion.span>
    </div>
  );
}
