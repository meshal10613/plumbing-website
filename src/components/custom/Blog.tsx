"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "10 Common Plumbing Problems & How to Avoid Them",
    category: "Plumbing Guide",
    date: "22 May 2026",
    author: "Admin",
    image: "/images/services_leak.png",
    desc: "Discover the most frequent issues homeowners face, from dripping faucets to clogged drains, and learn simple prevention tips.",
  },
  {
    id: 2,
    title: "Top Plumbing Tips Every Homeowner Should Know",
    category: "Maintenance",
    date: "18 May 2026",
    author: "Admin",
    image: "/images/services_faucet.png",
    desc: "Equip yourself with basic plumbing knowledge, like locating shut-off valves and maintaining your water heater efficiently.",
  },
];

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 md:py-28 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-2 text-brand-primary font-bold text-sm">
            <span className="w-6 h-[2px] bg-brand-accent"></span>
            <span>Plumbing Insights</span>
            <span className="w-6 h-[2px] bg-brand-accent"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-primary uppercase leading-tight">
            Explore Our Latest Blog
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog, idx) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group flex flex-col justify-between"
            >
              {/* Image & Category Tag */}
              <div className="relative h-[240px] sm:h-[300px] w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Floating Pill */}
                <span className="absolute top-4 left-4 bg-brand-accent text-brand-primary font-black uppercase text-[10px] tracking-widest px-3 py-1 rounded-full shadow-md">
                  {blog.category}
                </span>
              </div>

              {/* Blog Details content */}
              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Meta Indicators */}
                  <div className="flex items-center gap-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-brand-accent stroke-[2.5]" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={14} className="text-brand-accent stroke-[2.5]" />
                      By {blog.author}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-brand-primary uppercase tracking-wide leading-tight group-hover:text-brand-accent transition-colors duration-300">
                    {blog.title}
                  </h3>

                  {/* Short description */}
                  <p className="text-brand-muted text-sm leading-relaxed font-light">
                    {blog.desc}
                  </p>
                </div>

                {/* Read More button */}
                <div className="pt-6">
                  <a
                    href="#blog"
                    className="inline-flex items-center gap-2 bg-brand-accent text-brand-primary font-black px-6 py-2.5 rounded-full hover:bg-brand-primary hover:text-white transition-all duration-300 shadow-md text-xs uppercase tracking-wider group/btn"
                  >
                    Read More
                    <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};
