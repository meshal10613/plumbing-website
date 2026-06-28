"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { BrushStroke } from "./BrushStroke";

const projects = [
  {
    id: 1,
    category: "Commercial Sewer",
    title: "Sewer Line Repair",
    image: "/images/project_1.png",
  },
  {
    id: 2,
    category: "Residential Setup",
    title: "Modern Bathroom Plumbing",
    image: "/images/project_2.png",
  },
  {
    id: 3,
    category: "Industrial Piping",
    title: "Water Filtration System",
    image: "/images/project_3.png",
  },
];

export const Projects: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="projects"
      className="relative bg-brand-primary bg-grid-pattern py-24 md:py-32 text-white overflow-hidden"
    >
      {/* Top brush stroke divider - transition from white section to teal section */}
      <BrushStroke color="#0E4B3E" flip={true} className="absolute top-0 left-0 w-full z-20" />

      {/* Background radial glowing blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 z-10 relative py-8">
        {/* Header with Navigation Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-brand-accent font-bold text-sm">
              <span className="w-6 h-[2px] bg-brand-accent"></span>
              <span>Our Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase leading-tight">
              Explore Plumbing Projects
            </h2>
          </div>

          {/* Slider Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border-2 border-white/20 text-white hover:bg-white hover:text-brand-primary flex items-center justify-center transition-all duration-300 shadow-sm"
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary hover:bg-white hover:text-brand-primary flex items-center justify-center transition-all duration-300 shadow-md"
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Project Cards Slider */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="min-w-full sm:min-w-[45%] lg:min-w-[31.5%] snap-start bg-white/5 border border-white/10 rounded-3xl overflow-hidden group relative h-[380px] sm:h-[450px]"
            >
              {/* Image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 z-0"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent z-10 transition-opacity duration-300"></div>

              {/* Tag Details Overlapping Bottom */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col items-start gap-2">
                <span className="bg-brand-accent text-brand-primary font-black uppercase text-xs tracking-widest px-3.5 py-1.5 rounded-lg">
                  {project.category}
                </span>
                <div className="flex justify-between items-end w-full">
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide leading-tight group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  
                  {/* Arrow Action Button */}
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 group-hover:bg-brand-accent group-hover:border-brand-accent group-hover:text-brand-primary flex items-center justify-center transition-all duration-300 text-white shrink-0 ml-4">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom brush stroke divider - transition from teal section to white section */}
      <BrushStroke color="#ffffff" className="absolute bottom-0 left-0 w-full z-20" />
    </section>
  );
};
