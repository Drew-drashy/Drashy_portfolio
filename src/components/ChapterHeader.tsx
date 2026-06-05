"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
  number: string;
  title: string;
  subtitle?: string;
}

export default function ChapterHeader({ number, title, subtitle }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden py-16 px-6"
      style={{ background: "#0f0f13" }}
    >
      {/* Watermark number */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.05 } : { opacity: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        aria-hidden
        className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-white select-none pointer-events-none"
        style={{ fontSize: "18vw", lineHeight: 1 }}
      >
        {number}
      </motion.span>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3"
        >
          Chapter {number}
        </motion.p>

        <motion.h2
          initial={{ x: -60, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: -60, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-4xl sm:text-5xl font-black text-white tracking-tight"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
            className="mt-3 text-gray-400 text-base max-w-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
