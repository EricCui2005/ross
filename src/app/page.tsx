"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import ReviewsCarousel from "@/components/ReviewsCarousel";

const services = [
  {
    title: "Residential Construction",
    description:
      "Custom homes, additions, and full-scale renovations built to the highest standards of quality and design.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
      </svg>
    ),
  },
  {
    title: "Commercial Projects",
    description:
      "Office buildouts, retail spaces, and commercial renovations delivered on time and on budget.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Remodeling & Renovation",
    description:
      "Transform your existing space with expert kitchen, bathroom, and whole-home remodeling services.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
];

const stats = [
  { value: "150+", label: "Projects Completed" },
  { value: "15+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/Ross Construction Firm.jpg"
            alt="Ross Construction project"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-900/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="text-accent-light text-sm font-bold uppercase tracking-[0.2em]">
              Pittsburgh&apos;s Trusted Builder
            </span>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold text-white leading-tight">
              Built on Integrity.{" "}
              <span className="text-accent-light">Defined by Quality.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-lg">
              From concept to completion, Ross Construction Firm delivers
              exceptional craftsmanship for residential and commercial projects
              across the greater Pittsburgh area.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Get a Free Quote</Button>
              <Button href="/portfolio" variant="outline">
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-accent">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-white/80 uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection>
            <div className="relative overflow-visible">
              <Image
                src="/Ross Construction Firm Image.jpg"
                alt="Ross Construction team at work"
                width={640}
                height={480}
                className="rounded-xl object-cover w-full h-[360px] lg:h-[440px] shadow-lg"
              />
              <div className="absolute -bottom-5 -right-5 bg-accent text-white px-6 py-5 rounded-xl shadow-lg hidden md:block">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm mt-1 font-medium">Years of Excellence</div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">
              About Us
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
              Craftsmanship You Can Trust
            </h2>
            <p className="mt-6 text-slate-500 leading-relaxed text-base">
              Ross Construction Firm was founded on a simple principle: every
              project deserves the same level of care, precision, and dedication
              — regardless of size. From small renovations to large-scale builds,
              we bring uncompromising quality to every job.
            </p>
            <p className="mt-4 text-slate-500 leading-relaxed text-base">
              Our team of skilled professionals combines decades of experience
              with modern building techniques, ensuring your project is completed
              to the highest standards of safety and craftsmanship.
            </p>
            <div className="mt-8">
              <Button href="/services">Explore Our Services</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="What We Do"
            title="Our Core Services"
            description="We offer a full range of construction services tailored to meet the unique needs of every client."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 h-full"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-5">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Carousel */}
      <ReviewsCarousel />

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0">
          <Image
            src="/Ross Construction Firm (1).jpg"
            alt="Construction site"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/85" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="text-accent-light text-xs font-bold uppercase tracking-[0.2em]">
              Ready to Build?
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white leading-tight">
              Let&apos;s Bring Your Vision to Life
            </h2>
            <p className="mt-5 text-slate-300 leading-relaxed max-w-xl mx-auto">
              Whether you&apos;re planning a new build, renovation, or commercial
              project, our team is ready to deliver results that exceed your
              expectations.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact">Start Your Project</Button>
              <Button href="tel:+14129600153" variant="outline">
                Call (412) 960-0153
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
