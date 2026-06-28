"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Droplet, Wrench, Settings } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Leak Detection Repair",
    image: "/images/services_leak.png",
    icon: Droplet,
    desc: "Advanced electronic systems to locate and fix hidden water leaks quickly.",
  },
  {
    id: 2,
    title: "Faucet Fixture Installing",
    image: "/images/services_faucet.png",
    icon: Wrench,
    desc: "Professional installation and repair of luxury faucets and bathroom fixtures.",
  },
  {
    id: 3,
    title: "Drain Clean/Unblocking",
    image: "/images/services_drain.png",
    icon: Settings,
    desc: "Complete clearing and pipe restoration using powerful plumbing snake machinery.",
  },
];

export const Services: React.FC = () => {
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
    <section id="services" className="py-20 md:py-28 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-brand-primary font-bold text-sm">
              <span className="w-6 h-[2px] bg-brand-accent"></span>
              <span>Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-primary uppercase leading-tight">
              Our Plumbing Services
            </h2>
          </div>

          {/* Slider Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border-2 border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary flex items-center justify-center transition-all duration-300 shadow-md"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Services Slider Row */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4"
          style={{ scrollbarWidth: "none" }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="min-w-full sm:min-w-[45%] lg:min-w-[31.5%] snap-start bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-brand-primary/5 hover:border-brand-primary/10 transition-all duration-500 group flex flex-col justify-between"
            >
              {/* Image Section */}
              <div className="relative h-[250px] sm:h-[300px] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Custom Overlay Tag matching mockup */}
                <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-3 flex items-center gap-3 shadow-lg border border-gray-100/50 transform group-hover:scale-[1.02] transition-transform duration-300">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent text-brand-primary flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-brand-accent transition-colors duration-300">
                    <service.icon size={20} className="stroke-[2.5]" />
                  </div>
                  <span className="font-extrabold text-brand-primary text-sm sm:text-base tracking-wide uppercase">
                    {service.title}
                  </span>
                </div>
              </div>

              {/* Description Section */}
              <div className="p-6 pt-8 space-y-4">
                <p className="text-brand-muted text-sm leading-relaxed font-light">
                  {service.desc}
                </p>
                <a
                  href="#contact"
                  className="group/link inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-brand-primary hover:text-brand-accent transition-all duration-300"
                >
                  Book Service <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
