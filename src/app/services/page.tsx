"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";

const services = [
  {
    title: "Custom Home Construction",
    description:
      "Build the home you've always envisioned. We manage every detail from foundation to finish, working closely with you to ensure your custom home reflects your lifestyle and meets the highest construction standards.",
    features: [
      "Architectural coordination",
      "Full project management",
      "Premium materials sourcing",
      "Energy-efficient building practices",
    ],
    image: "/Ross Construction Firm Image (1).jpg",
  },
  {
    title: "Commercial Construction",
    description:
      "From office buildouts to retail spaces and industrial facilities, we deliver commercial projects that are functional, on schedule, and built to last. Our team understands the demands of commercial work and executes with precision.",
    features: [
      "Tenant improvements",
      "Office & retail buildouts",
      "Code compliance management",
      "Minimal business disruption",
    ],
    image: "/Ross Construction Firm (2).jpg",
  },
  {
    title: "Kitchen & Bath Remodeling",
    description:
      "Transform the heart of your home with a kitchen or bathroom renovation that combines beautiful design with expert craftsmanship. We handle plumbing, electrical, cabinetry, tile, and every detail in between.",
    features: [
      "Custom cabinetry & countertops",
      "Tile & flooring installation",
      "Plumbing & electrical upgrades",
      "Design consultation",
    ],
    image: "/Ross Construction Firm (3).jpg",
  },
  {
    title: "Additions & Expansions",
    description:
      "Need more space? We design and build seamless additions that match your existing structure while adding the square footage and functionality your growing family or business needs.",
    features: [
      "Room additions",
      "Second-story additions",
      "Garage conversions",
      "Sunrooms & enclosed patios",
    ],
    image: "/Ross Construction Firm (4).jpg",
  },
  {
    title: "Exterior & Structural Work",
    description:
      "Protect and enhance your property with expert exterior services including roofing, siding, decks, and structural repairs. We build with durability and curb appeal in mind.",
    features: [
      "Roofing & siding",
      "Deck & patio construction",
      "Foundation repair",
      "Structural reinforcement",
    ],
    image: "/Ross Construction Firm (5).jpg",
  },
  {
    title: "Project Consultation",
    description:
      "Not sure where to start? Our experienced team provides detailed consultations to help you plan, budget, and visualize your project before breaking ground. We walk you through every step of the process.",
    features: [
      "Feasibility assessments",
      "Budget planning",
      "Timeline development",
      "Permit coordination",
    ],
    image: "/Ross Construction Firm (6).jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent-light text-xs font-bold uppercase tracking-[0.2em]">
              What We Offer
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-white">
              Our Services
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto leading-relaxed">
              From ground-up builds to precision renovations, we bring expertise
              and care to every project. Explore our full range of construction
              services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 space-y-20 lg:space-y-28">
          {services.map((service, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <AnimatedSection
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={640}
                      height={440}
                      className="w-full h-[300px] md:h-[400px] object-cover"
                    />
                  </motion.div>
                </div>
              </AnimatedSection>

              <AnimatedSection
                delay={0.1}
                className={i % 2 === 1 ? "lg:order-1" : ""}
              >
                <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">
                  0{i + 1}
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                  {service.title}
                </h2>
                <p className="mt-4 text-slate-500 leading-relaxed">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {service.features.map((feature, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-3 h-3 text-accent"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <SectionHeading
            label="Get Started"
            title="Ready to Discuss Your Project?"
            description="Contact us today for a free consultation. We'll help you plan, budget, and execute your next construction project with confidence."
            light
          />
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/contact">Request a Quote</Button>
            <Button href="tel:+14129600153" variant="outline">
              Call (412) 960-0153
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
