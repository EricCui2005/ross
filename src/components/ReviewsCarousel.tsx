"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Michael T.",
    role: "Homeowner",
    stars: 5,
    text: "Ross Construction transformed our outdated kitchen into a stunning modern space. The attention to detail was incredible, and John kept us informed every step of the way.",
  },
  {
    name: "Sarah & David L.",
    role: "Residential Clients",
    stars: 5,
    text: "We hired Ross Construction for a full home renovation and couldn't be happier. They finished on time, on budget, and the quality exceeded our expectations.",
  },
  {
    name: "James R.",
    role: "Business Owner",
    stars: 5,
    text: "Our office buildout was handled professionally from start to finish. The team was respectful of our business operations and delivered a beautiful workspace.",
  },
  {
    name: "Patricia M.",
    role: "Homeowner",
    stars: 5,
    text: "From the initial consultation to the final walkthrough, the entire experience was seamless. Our bathroom remodel looks like something out of a magazine.",
  },
  {
    name: "Robert & Linda K.",
    role: "Residential Clients",
    stars: 4,
    text: "Great craftsmanship and reliable communication. Ross Construction built our deck and patio area, and it's become our favorite part of the house.",
  },
  {
    name: "Angela W.",
    role: "Property Manager",
    stars: 5,
    text: "We've used Ross Construction for multiple commercial projects. Their consistency, professionalism, and quality keep us coming back every time.",
  },
  {
    name: "Thomas H.",
    role: "Homeowner",
    stars: 5,
    text: "The basement finishing project was done beautifully. Clean work, fair pricing, and a team that genuinely cares about doing things right.",
  },
  {
    name: "Karen S.",
    role: "Homeowner",
    stars: 5,
    text: "I was nervous about a major renovation, but Ross Construction made the process stress-free. They treated our home like it was their own.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <div className="flex-shrink-0 w-[340px] bg-white rounded-xl border border-slate-100 p-6 shadow-sm mx-3">
      <StarRating count={review.stars} />
      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
          {review.name.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-800">
            {review.name}
          </div>
          <div className="text-xs text-slate-400">{review.role}</div>
        </div>
      </div>
    </div>
  );
}

export default function ReviewsCarousel() {
  // Duplicate reviews for seamless infinite scroll
  const duplicated = [...reviews, ...reviews];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-800">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed text-slate-500">
            Don&apos;t just take our word for it — hear from the homeowners and
            businesses we&apos;ve had the privilege to work with.
          </p>
        </motion.div>
      </div>

      {/* First row - scrolls left */}
      <div className="relative mb-6">
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {duplicated.map((review, i) => (
            <ReviewCard key={`row1-${i}`} review={review} />
          ))}
        </motion.div>
      </div>

      {/* Second row - scrolls right */}
      <div className="relative">
        <motion.div
          className="flex"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 45,
              ease: "linear",
            },
          }}
        >
          {[...duplicated].reverse().map((review, i) => (
            <ReviewCard key={`row2-${i}`} review={review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
