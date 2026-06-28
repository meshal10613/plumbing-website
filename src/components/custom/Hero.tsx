"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowUpRight } from "lucide-react";
import { BrushStroke } from "./BrushStroke";

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-brand-primary bg-grid-pattern pt-10 md:pt-16 pb-20 md:pb-28 overflow-hidden text-white flex flex-col justify-between min-h-[85vh] md:min-h-[90vh]"
    >
      {/* Background Glowing Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-accent/10 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-accent/5 blur-[90px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8">
        
        {/* Left Content */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6 md:space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-accent"></span>
            </span>
            <span className="text-[10px] font-black tracking-widest uppercase text-white/95">
              Trusted Plumbing Experts
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-1"
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.85] text-white">
              PLUMBING <br />
              <span className="text-stroke-accent">
                SOLUTIONS
              </span>
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-white/70 max-w-lg leading-relaxed font-light"
          >
            We provide top-rated, high-quality, and friendly residential and commercial plumbing services. From emergency leak repairs to full system installations.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="bg-brand-accent text-brand-primary font-black px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-white hover:shadow-white/10 transition-all duration-300 w-full sm:w-auto shadow-lg hover:shadow-brand-accent/20 group"
            >
              Request Service
              <ArrowUpRight size={18} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="tel:+1123456789"
              className="border border-white/10 hover:border-brand-accent/30 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white font-black px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 w-full sm:w-auto"
            >
              <Phone size={16} fill="currentColor" className="text-brand-accent" />
              <span>+1 123 456 789</span>
            </a>
          </motion.div>
        </div>

        {/* Right Visuals */}
        <div className="lg:col-span-6 relative flex items-center justify-center mt-12 lg:mt-0 z-10">
          
          {/* Main Plumber Image (Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-[280px] h-[350px] sm:w-[350px] sm:h-[450px] md:w-[400px] md:h-[500px] rounded-[36px] overflow-hidden shadow-2xl border border-white/10 z-10 self-end lg:ml-auto"
          >
            <Image
              src="/images/hero_plumber.png"
              alt="Professional Plumber"
              fill
              className="object-cover object-top"
              priority
            />
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent"></div>
          </motion.div>

          {/* Secondary Circle Image (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="absolute left-[-10px] sm:left-0 md:left-4 bottom-8 w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden border-4 border-brand-accent z-20 shadow-2xl"
          >
            <Image
              src="/images/hero_plumber_circle.png"
              alt="Plumbing work detail"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Rotating "BOOK NOW" Badge */}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            className="absolute left-[38%] top-[25%] sm:left-[35%] sm:top-[28%] md:left-[35%] md:top-[30%] z-30 cursor-pointer group"
          >
            <div className="relative w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full bg-brand-accent text-brand-primary flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300">
              {/* Rotating Circular Text SVG */}
              <svg
                viewBox="0 0 100 100"
                className="absolute w-full h-full animate-[spin_20s_linear_infinite]"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text className="text-[10px] font-black tracking-[0.16em] uppercase fill-brand-primary">
                  <textPath href="#circlePath" startOffset="0%">
                    * BOOK NOW * PLUMBIN * BOOK NOW * PLUMBIN
                  </textPath>
                </text>
              </svg>
              {/* Center Arrow */}
              <ArrowUpRight size={28} className="text-brand-primary transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>
        </div>
      </div>

      {/* Jagged Brush Stroke Divider */}
      <BrushStroke color="#ffffff" className="absolute bottom-0 left-0 w-full z-20" />
    </section>
  );
};
