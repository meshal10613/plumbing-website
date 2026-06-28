"use client";

import React, { useState } from "react";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    text: "Their speed, quality of work, and friendly plumbers made my experience fantastic. The leak was found in minutes and repaired with no mess left behind. Highly recommended!",
    name: "Michael A. Taylor",
    role: "Project Manager",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 2,
    text: "Superb service! I had an emergency pipe burst at 2 AM. They dispatched a technician immediately who resolved the issue quickly and professionally. Absolutely life-savers!",
    name: "Sarah Jenkins",
    role: "Homeowner",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 3,
    text: "Highly skilled crew. They replaced my home's entire main water manifold and faucets. Pricing was transparent and flat-rate as promised. Will use them for all future plumbing needs.",
    name: "David K. Martinez",
    role: "Property Owner",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
  },
];

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1); // 1 = Next, -1 = Prev

  const handleNext = () => {
    setDir(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDir(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 80 : -80,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white relative overflow-hidden">
      
      {/* Background Graphic blobs */}
      <div className="absolute top-1/2 left-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-brand-light/50 blur-[90px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Title & Stats Badges */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-brand-primary font-black text-xs uppercase tracking-widest bg-brand-light border border-brand-primary/5 px-4 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                <span>Testimonial</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-brand-primary uppercase leading-[1.05] tracking-tight">
                Our Clients <br />
                Say It Best<span className="text-brand-accent">.</span>
              </h2>
            </div>
            
            <p className="text-brand-muted text-base md:text-lg leading-relaxed font-light max-w-sm">
              We take pride in delivering fast, clean, and top-tier plumbing services. Read how we’ve helped families and businesses restore peace of mind.
            </p>

            {/* Ratings Summary Banner */}
            <div className="p-6 bg-brand-light/60 border border-brand-primary/5 rounded-3xl w-full max-w-sm space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {testimonials.map((t) => (
                    <img
                      key={t.id}
                      src={t.avatar}
                      alt={t.name}
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <span className="text-xs font-black text-brand-primary uppercase tracking-wider">
                  Trusted by 2,500+ Customers
                </span>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-brand-primary/5">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-brand-accent fill-brand-accent stroke-brand-primary stroke-[1.5]" />
                  ))}
                </div>
                <span className="text-sm font-black text-brand-primary">4.9 / 5.0 Rating</span>
              </div>
            </div>
          </div>

          {/* Right Column: Sliding Testimonial Card */}
          <div className="lg:col-span-7 relative">
            
            {/* Main Carousel Wrapper */}
            <div className="bg-brand-primary bg-grid-pattern text-white rounded-[36px] p-8 sm:p-12 md:p-16 shadow-2xl border border-white/5 relative min-h-[380px] flex flex-col justify-between overflow-hidden">
              
              {/* Top ambient glowing circle */}
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none"></div>

              {/* Decorative Large Quote Icon */}
              <div className="absolute top-8 right-8 text-brand-accent/10 pointer-events-none select-none">
                <Quote size={80} fill="currentColor" />
              </div>

              {/* Slider Content - AnimatePresence */}
              <div className="relative z-10 flex-grow flex items-center">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={current}
                    custom={dir}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="space-y-8 w-full"
                  >
                    <p className="text-lg sm:text-xl md:text-2xl font-light italic leading-relaxed text-white/90">
                      "{testimonials[current].text}"
                    </p>

                    {/* Reviewer Details Row */}
                    <div className="flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-white/10">
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-brand-accent shadow-lg shrink-0">
                          <img
                            src={testimonials[current].avatar}
                            alt={testimonials[current].name}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        {/* Name & Role */}
                        <div>
                          <h4 className="font-extrabold text-white text-base tracking-wide uppercase">
                            {testimonials[current].name}
                          </h4>
                          <p className="text-brand-accent text-xs font-black uppercase tracking-widest mt-0.5">
                            {testimonials[current].role}
                          </p>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                        {[...Array(testimonials[current].rating)].map((_, i) => (
                          <Star key={i} size={14} className="text-brand-accent fill-brand-accent stroke-[1]" />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Navigation & Pagination dots */}
              <div className="relative z-10 flex items-center justify-between pt-10 mt-6 border-t border-white/5">
                {/* Dots indicator */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDir(idx > current ? 1 : -1);
                        setCurrent(idx);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === current ? "w-6 bg-brand-accent" : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    ></button>
                  ))}
                </div>

                {/* Arrow Controllers */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    className="w-11 h-11 rounded-full border border-white/10 hover:border-brand-accent/30 bg-white/5 hover:bg-white/10 hover:text-brand-accent flex items-center justify-center transition-all duration-300"
                    aria-label="Previous review"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-11 h-11 rounded-full bg-brand-accent text-brand-primary hover:bg-white flex items-center justify-center transition-all duration-300 shadow-md shadow-brand-accent/10"
                    aria-label="Next review"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
