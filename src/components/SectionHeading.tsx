"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="text-center mb-14"
    >
      <span
        className={`text-xs font-bold uppercase tracking-[0.2em] ${
          light ? "text-accent-light" : "text-accent"
        }`}
      >
        {label}
      </span>
      <h2
        className={`mt-3 text-3xl md:text-4xl font-bold ${
          light ? "text-white" : "text-slate-800"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl mx-auto text-base leading-relaxed ${
            light ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
