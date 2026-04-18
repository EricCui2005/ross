"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "@/components/Button";

const images = [
  {
    src: "/Ross Construction Firm.jpg",
    alt: "Ross Construction project showcase",
    category: "Commercial",
  },
  {
    src: "/Ross Construction Firm Image.jpg",
    alt: "Professional construction work",
    category: "Residential",
  },
  {
    src: "/Ross Construction Firm Image (1).jpg",
    alt: "Custom home construction",
    category: "Residential",
  },
  {
    src: "/Ross Construction Firm (1).jpg",
    alt: "Construction site progress",
    category: "Commercial",
  },
  {
    src: "/Ross Construction Firm (2).jpg",
    alt: "Commercial buildout",
    category: "Commercial",
  },
  {
    src: "/Ross Construction Firm (3).jpg",
    alt: "Kitchen remodel project",
    category: "Remodel",
  },
  {
    src: "/Ross Construction Firm (4).jpg",
    alt: "Home addition project",
    category: "Residential",
  },
  {
    src: "/Ross Construction Firm (5).jpg",
    alt: "Exterior construction work",
    category: "Exterior",
  },
  {
    src: "/Ross Construction Firm (6).jpg",
    alt: "Finished construction project",
    category: "Remodel",
  },
];

const categories = ["All", "Residential", "Commercial", "Remodel", "Exterior"];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? images
      : images.filter((img) => img.category === filter);

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent-light text-xs font-bold uppercase tracking-[0.2em]">
              Our Work
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-white">
              Project Portfolio
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Browse our collection of completed projects. Every build reflects
              our commitment to quality craftsmanship and attention to detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filter === cat
                    ? "bg-accent text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <AnimatedSection>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md"
                      onClick={() => setSelected(i)}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={600}
                        height={400}
                        className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-105 rounded-xl"
                      />
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300 flex items-end">
                        <div className="p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <span className="text-accent-light text-xs font-bold uppercase tracking-wider">
                            {img.category}
                          </span>
                          <p className="text-white text-sm mt-1">{img.alt}</p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatedSection>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[selected].src}
                alt={filtered[selected].alt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="mt-4 text-center">
                <span className="text-accent-light text-xs font-bold uppercase tracking-wider">
                  {filtered[selected].category}
                </span>
                <p className="text-white text-sm mt-1">
                  {filtered[selected].alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="text-accent-light text-xs font-bold uppercase tracking-[0.2em]">
              Inspired?
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">
              Your Project Could Be Next
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Let&apos;s discuss how we can bring your vision to life with the
              same quality and craftsmanship you see here.
            </p>
            <div className="mt-8">
              <Button href="/contact">Start Your Project</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
