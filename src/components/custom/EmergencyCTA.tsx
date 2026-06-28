"use client";

import React from "react";
import Image from "next/image";
import { Phone, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { BrushStroke } from "./BrushStroke";

export const EmergencyCTA: React.FC = () => {
  return (
    <section className="relative bg-brand-accent py-20 md:py-24 overflow-hidden">
      
      {/* Top Divider: White Brush stroke separating blog and emergency banner */}
      <BrushStroke color="#ffffff" flip={true} className="absolute top-0 left-0 w-full z-20" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8 text-brand-primary">
            
            {/* Small Badge */}
            <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              <Calendar size={14} className="stroke-[2.5]" />
              <span>We Are Available 24/7</span>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] text-brand-primary">
              Emergency Plumbing? <br />
              We Ready 24/7 Hours
            </h2>

            {/* Description */}
            <p className="text-brand-primary/80 text-sm sm:text-base max-w-lg leading-relaxed font-light">
              Pipe burst? Sewer back up? No matter what plumbing emergency you face, our skilled plumbers are on standby to restore order to your home or office.
            </p>

            {/* Call to Action Button */}
            <div>
              <a
                href="tel:+1123456789"
                className="bg-brand-primary text-white font-black px-8 py-4 rounded-full flex items-center gap-2.5 hover:bg-white hover:text-brand-primary transition-all duration-300 shadow-xl hover:shadow-brand-primary/20 uppercase text-sm tracking-wider"
              >
                <Phone size={16} fill="currentColor" className="text-brand-accent" />
                <span>Call Us Now</span>
              </a>
            </div>

          </div>

          {/* Right Side Plumber Image */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full overflow-hidden border-8 border-white shadow-2xl"
            >
              <Image
                src="/images/emergency_plumber.png"
                alt="Emergency plumber"
                fill
                className="object-cover object-top"
              />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Bottom Divider: White brush stroke separating emergency banner and footer */}
      <BrushStroke color="#ffffff" className="absolute bottom-0 left-0 w-full z-20" />
    </section>
  );
};
