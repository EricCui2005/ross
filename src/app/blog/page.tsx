"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const blogPosts = [
  {
    slug: "kitchen-remodel-trends-2025",
    title: "Top Kitchen Remodel Trends to Watch in 2025",
    excerpt:
      "From open shelving to bold backsplashes, discover the kitchen renovation trends that are transforming Pittsburgh homes this year.",
    category: "Remodeling",
    date: "April 10, 2025",
    readTime: "5 min read",
    image: "/Ross Construction Firm.jpg",
  },
  {
    slug: "choosing-right-contractor",
    title: "How to Choose the Right General Contractor for Your Project",
    excerpt:
      "Hiring the wrong contractor can cost you time and money. Here are the essential questions to ask before signing a contract.",
    category: "Tips & Advice",
    date: "March 28, 2025",
    readTime: "4 min read",
    image: "/Ross Construction Firm Image.jpg",
  },
  {
    slug: "commercial-buildout-guide",
    title: "A Complete Guide to Commercial Buildouts in Pittsburgh",
    excerpt:
      "Planning a retail or office buildout? Learn about permits, timelines, and budgeting for commercial construction in the Pittsburgh area.",
    category: "Commercial",
    date: "March 15, 2025",
    readTime: "6 min read",
    image: "/Ross Construction Firm (1).jpg",
  },
  {
    slug: "energy-efficient-home-upgrades",
    title: "5 Energy-Efficient Home Upgrades That Pay for Themselves",
    excerpt:
      "Invest in your home's efficiency with upgrades that lower utility bills and increase property value over time.",
    category: "Residential",
    date: "February 22, 2025",
    readTime: "4 min read",
    image: "/Ross Construction Firm.jpg",
  },
  {
    slug: "bathroom-renovation-mistakes",
    title: "Common Bathroom Renovation Mistakes (And How to Avoid Them)",
    excerpt:
      "Don't let avoidable errors derail your bathroom remodel. Learn from the most common pitfalls we see on job sites.",
    category: "Remodeling",
    date: "February 8, 2025",
    readTime: "5 min read",
    image: "/Ross Construction Firm Image.jpg",
  },
  {
    slug: "why-pittsburgh-construction-booming",
    title: "Why Pittsburgh's Construction Industry Is Booming in 2025",
    excerpt:
      "With new developments and revitalization projects across the city, Pittsburgh is experiencing a construction renaissance.",
    category: "Industry News",
    date: "January 20, 2025",
    readTime: "3 min read",
    image: "/Ross Construction Firm (1).jpg",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-accent-light text-xs font-bold uppercase tracking-[0.2em]">
            Insights & Updates
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-white">
            Our Blog
          </h1>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto leading-relaxed">
            Expert advice, project insights, and the latest trends in
            residential and commercial construction.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 0.08}>
                <article className="group bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden h-full flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                      <time>{post.date}</time>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-800 group-hover:text-accent transition-colors duration-200 leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm text-slate-500 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-5">
                      <span className="text-accent text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
                        Read More
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <SectionHeading
            label="Stay Updated"
            title="Get Construction Tips & News"
            description="Subscribe to our newsletter for the latest project insights, industry trends, and expert advice delivered to your inbox."
          />
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-2 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-accent transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-white text-sm font-semibold rounded-lg hover:bg-accent-dark transition-colors uppercase tracking-wide"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
