"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "REQUEST A SERVICE",
    desc: "Contact us via our website form or call us directly. Our dispatcher will schedule your appointment immediately.",
    position: "top-left",
  },
  {
    num: "02",
    title: "DISCUSS PROBLEM",
    desc: "Our technician will arrive on time to discuss the symptoms, inspect, and map out the exact trouble zones.",
    position: "top-right",
  },
  {
    num: "03",
    title: "TECHNICAL SURVEY",
    desc: "We perform a thorough diagnostic assessment and provide you with a clear, flat-rate quote before any work starts.",
    position: "bottom-left",
  },
  {
    num: "04",
    title: "SERVICE DELIVERED",
    desc: "Our skilled plumbers perform the repairs with precision. We clean up after ourselves and verify everything works perfectly.",
    position: "bottom-right",
  },
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24 space-y-3">
          <div className="flex items-center justify-center gap-2 text-brand-primary font-bold text-sm">
            <span className="w-6 h-[2px] bg-brand-accent"></span>
            <span>Plumbing Guide</span>
            <span className="w-6 h-[2px] bg-brand-accent"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-primary uppercase leading-tight">
            Our Plumbing Process
          </h2>
        </div>

        {/* Process Diagram Container */}
        {/* Desktop View (Circular Layout) */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-center relative min-h-[500px]">
          
          {/* Decorative Connection lines */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1000 500" fill="none">
              {/* Lines from steps to center (500, 250) */}
              <line x1="260" y1="120" x2="380" y2="200" stroke="#C2F53F" strokeWidth="2" strokeDasharray="6 4" />
              <line x1="740" y1="120" x2="620" y2="200" stroke="#C2F53F" strokeWidth="2" strokeDasharray="6 4" />
              <line x1="260" y1="380" x2="380" y2="300" stroke="#C2F53F" strokeWidth="2" strokeDasharray="6 4" />
              <line x1="740" y1="380" x2="620" y2="300" stroke="#C2F53F" strokeWidth="2" strokeDasharray="6 4" />
            </svg>
          </div>

          {/* Left Steps: 01 & 03 */}
          <div className="col-span-4 flex flex-col space-y-24 z-10">
            {/* Step 01 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-right flex flex-col items-end space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary flex items-center justify-center font-black text-lg shadow-md border-2 border-white">
                01
              </div>
              <h3 className="font-extrabold text-brand-primary text-lg tracking-wider uppercase">
                {steps[0].title}
              </h3>
              <p className="text-brand-muted text-sm max-w-[280px] leading-relaxed font-light">
                {steps[0].desc}
              </p>
            </motion.div>

            {/* Step 03 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-right flex flex-col items-end space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary flex items-center justify-center font-black text-lg shadow-md border-2 border-white">
                03
              </div>
              <h3 className="font-extrabold text-brand-primary text-lg tracking-wider uppercase">
                {steps[2].title}
              </h3>
              <p className="text-brand-muted text-sm max-w-[280px] leading-relaxed font-light">
                {steps[2].desc}
              </p>
            </motion.div>
          </div>

          {/* Center Circular Image */}
          <div className="col-span-4 flex justify-center z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-[280px] h-[280px] rounded-full overflow-hidden border-8 border-brand-light shadow-2xl flex items-center justify-center"
            >
              <Image
                src="/images/process_center.png"
                alt="Plumber diagnosing"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Right Steps: 02 & 04 */}
          <div className="col-span-4 flex flex-col space-y-24 z-10">
            {/* Step 02 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-left flex flex-col items-start space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary flex items-center justify-center font-black text-lg shadow-md border-2 border-white">
                02
              </div>
              <h3 className="font-extrabold text-brand-primary text-lg tracking-wider uppercase">
                {steps[1].title}
              </h3>
              <p className="text-brand-muted text-sm max-w-[280px] leading-relaxed font-light">
                {steps[1].desc}
              </p>
            </motion.div>

            {/* Step 04 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-left flex flex-col items-start space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary flex items-center justify-center font-black text-lg shadow-md border-2 border-white">
                04
              </div>
              <h3 className="font-extrabold text-brand-primary text-lg tracking-wider uppercase">
                {steps[3].title}
              </h3>
              <p className="text-brand-muted text-sm max-w-[280px] leading-relaxed font-light">
                {steps[3].desc}
              </p>
            </motion.div>
          </div>

        </div>

        {/* Mobile/Tablet View (Vertical List) */}
        <div className="lg:hidden flex flex-col space-y-10 relative">
          {/* Vertical center line */}
          <div className="absolute left-[24px] top-4 bottom-4 w-[2px] bg-brand-accent z-0"></div>

          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex gap-6 items-start relative z-10"
            >
              {/* Number Circle */}
              <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary flex items-center justify-center font-black text-lg shadow-md border-2 border-white shrink-0">
                {step.num}
              </div>

              {/* Text Card */}
              <div className="bg-brand-light rounded-2xl p-6 shadow-sm border border-gray-100 flex-1 space-y-2">
                <h3 className="font-extrabold text-brand-primary tracking-wider uppercase text-base sm:text-lg">
                  {step.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Center Image displayed at bottom on mobile */}
          <div className="flex justify-center pt-8">
            <div className="relative w-[200px] h-[200px] rounded-full overflow-hidden border-4 border-brand-light shadow-xl">
              <Image
                src="/images/process_center.png"
                alt="Plumber diagnosing"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
