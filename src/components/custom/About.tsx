"use client";

import React from "react";
import Image from "next/image";
import { Check, Play } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Top Grid: Image Left, Text Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Experience Badge */}
          <div className="lg:col-span-6 relative">
            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="absolute -top-6 -left-6 z-20 bg-brand-accent text-brand-primary p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center min-w-[130px]"
            >
              <span className="text-4xl font-extrabold leading-none">10+</span>
              <span className="text-[10px] uppercase font-black tracking-widest mt-1 text-center leading-tight">
                Years Of <br /> Experience
              </span>
            </motion.div>

            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-[350px] sm:h-[450px] rounded-3xl overflow-hidden shadow-xl border border-gray-100"
            >
              <Image
                src="/images/about_plumber.png"
                alt="Plumber working under sink"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Right Column: Title & Text */}
          <div className="lg:col-span-6 flex flex-col space-y-6 md:space-y-8">
            <div className="space-y-3">
              {/* Badge */}
              <div className="flex items-center gap-2 text-brand-primary font-bold text-sm">
                <span className="w-6 h-[2px] bg-brand-accent"></span>
                <span>About Us</span>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-primary uppercase leading-tight">
                Meet The Team Behind <br className="hidden sm:inline" />
                Flow Friendly Plumbing
              </h2>
            </div>

            {/* Description */}
            <p className="text-brand-muted text-base md:text-lg leading-relaxed font-light">
              We are friendly, local plumbers dedicated to providing premium solutions for all your residential and commercial plumbing needs. With years of hands-on experience, our crew delivers outstanding service with maximum speed.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Licensed & Insured Plumbers",
                "24/7 Emergency Repairs",
                "Transparent Flat-Rate Pricing",
                "Satisfaction Guaranteed",
                "Advanced Diagnostic Tools",
                "Eco-Friendly Practices",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-brand-primary stroke-[3]" />
                  </div>
                  <span className="text-brand-text font-medium text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div>
              <a
                href="#contact"
                className="inline-block bg-brand-accent text-brand-primary font-bold px-8 py-3.5 rounded-full hover:bg-brand-primary hover:text-white transition-all duration-300 shadow-md hover:shadow-brand-primary/10 uppercase text-sm tracking-wider"
              >
                Explore Our History
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section: Stats Grid & Video play card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-20 pt-16 border-t border-gray-100">
          {/* Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-6">
            {[
              { value: "10K", label: "Services" },
              { value: "98%", label: "Success" },
              { value: "20K", label: "Completed" },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center text-center py-6 px-3 bg-brand-light/60 backdrop-blur-sm border border-brand-primary/5 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-primary/10 transition-all duration-300">
                <span className="text-3xl sm:text-4xl font-black text-brand-primary tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-muted leading-tight mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Video Preview Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-[220px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 group cursor-pointer"
            >
              <Image
                src="/images/hero_plumber_circle.png"
                alt="Plumbing work video play preview"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-brand-primary/30 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-brand-accent text-brand-primary flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                  <Play size={24} fill="currentColor" className="ml-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};
