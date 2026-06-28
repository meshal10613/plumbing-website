"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-gray-100">
          
          {/* Logo & Description Column */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-brand-accent text-brand-primary p-2 rounded-lg font-bold flex items-center justify-center transition-transform group-hover:scale-105">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M19.427 15.428a2 2 0 0 0-1.022-.547l-2.387-.477a6 6 0 0 0-3.86.517l-.318.158a6 6 0 0 1-3.86.517L5.605 15.15a2 2 0 0 1-1.177-3.11l.03-.041a6.002 6.002 0 0 0 .546-6.735l-.158-.318a6.002 6.002 0 0 1 .547-6.735L6.347.962a2 2 0 0 1 3.11-1.177l.041.03a6 6 0 0 0 6.735.546l.318-.158a6.002 6.002 0 0 1 6.735.547l.95.95a2 2 0 0 1-1.177 3.11l-.041-.03a6.002 6.002 0 0 0-6.735-.546l-.318.158a6.002 6.002 0 0 1-6.735-.547l-.95-.95a2 2 0 0 1 1.177-3.11l.041.03a6.002 6.002 0 0 0 6.735.546l.318-.158a6.002 6.002 0 0 1 6.735.547l.95.95a2 2 0 0 1-1.177 3.11z" />
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              </div>
              <span className="text-xl font-black tracking-wider text-brand-primary">
                PLUMBIN<span className="text-brand-accent">.</span>
              </span>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed font-light max-w-sm">
              We provide professional residential and commercial plumbing services. Friendly technicians, transparent pricing, and 24/7 availability.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-brand-light hover:bg-brand-accent text-brand-primary flex items-center justify-center transition-all duration-300 border border-gray-100 shadow-sm" aria-label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-brand-light hover:bg-brand-accent text-brand-primary flex items-center justify-center transition-all duration-300 border border-gray-100 shadow-sm" aria-label="Twitter">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-brand-light hover:bg-brand-accent text-brand-primary flex items-center justify-center transition-all duration-300 border border-gray-100 shadow-sm" aria-label="Instagram">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.315 2c2.43 0 2.784.01 3.71.054.937.04 1.612.188 2.185.41.592.23 1.094.538 1.594 1.04.5.5.807 1 1.037 1.593.223.574.37 1.25.41 2.18.04.925.049 1.282.049 3.712 0 2.43-.009 2.784-.048 3.71-.04.938-.187 1.613-.41 2.186-.23.592-.538 1.094-1.038 1.594-.5.5-1.002.808-1.593 1.038-.574.222-1.25.369-2.185.41-.925.04-1.281.049-3.71.049-2.43 0-2.78-.009-3.711-.048-.937-.04-1.613-.188-2.186-.41-.592-.23-1.094-.539-1.594-1.039-.5-.5-.808-1-1.039-1.593-.222-.574-.369-1.25-.41-2.185-.04-.925-.049-1.282-.049-3.71 0-2.43.009-2.783.048-3.71.04-.937.188-1.613.41-2.186.23-.592.539-1.094 1.039-1.594.5-.5 1-.808 1.593-1.039.574-.222 1.25-.369 2.185-.41.925-.04 1.282-.049 3.711-.049zm-.315 2c-2.404 0-2.686.01-3.631.053-.886.04-1.366.188-1.686.313-.424.164-.726.36-1.043.678-.319.319-.515.621-.679 1.043-.125.32-.273.8-.313 1.686-.039.945-.048 1.227-.048 3.631 0 2.404.009 2.686.048 3.631.04.886.188 1.366.313 1.686.164.424.36.726.678 1.043.319.319.621.515 1.043.679.32.125.8.273 1.686.313.945.039 1.227.048 3.631.048 2.404 0 2.686-.009 3.631-.048.886-.04 1.366-.188 1.686-.313.424-.164.726-.36 1.043-.678.319-.319.515-.621.679-1.043.125-.32.273-.8.313-1.686.039-.945.048-1.227.048-3.631 0-2.404-.009-2.686-.048-3.631-.04-.886-.188-1.366-.313-1.686-.164-.424-.36-.726-.678-1.043-.319-.319-.621-.515-1.043-.679-.32-.125-.8-.273-1.686-.313-.945-.039-1.227-.048-3.631-.048zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-brand-light hover:bg-brand-accent text-brand-primary flex items-center justify-center transition-all duration-300 border border-gray-100 shadow-sm" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 md:col-span-1 flex flex-col space-y-6">
            <h4 className="font-extrabold text-brand-primary uppercase text-sm tracking-widest border-l-2 border-brand-accent pl-3">
              Quick Links
            </h4>
            <div className="flex flex-col space-y-3 text-sm font-semibold text-brand-muted">
              <Link href="#home" className="hover:text-brand-primary transition-colors">Home</Link>
              <Link href="#about" className="hover:text-brand-primary transition-colors">About Us</Link>
              <Link href="#services" className="hover:text-brand-primary transition-colors">Our Services</Link>
              <Link href="#projects" className="hover:text-brand-primary transition-colors">Our Projects</Link>
              <Link href="#contact" className="hover:text-brand-primary transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact Info Column */}
          <div className="lg:col-span-3 md:col-span-1 flex flex-col space-y-6">
            <h4 className="font-extrabold text-brand-primary uppercase text-sm tracking-widest border-l-2 border-brand-accent pl-3">
              Contact Info
            </h4>
            <div className="flex flex-col space-y-4 text-sm font-semibold text-brand-muted">
              <span className="flex items-start gap-2.5">
                <MapPin size={18} className="text-brand-accent shrink-0 mt-0.5" />
                <span>123 Flow Street, Suite 400,<br />Los Angeles, California, USA</span>
              </span>
              <span className="flex items-center gap-2.5">
                <Phone size={18} className="text-brand-accent shrink-0" />
                <a href="tel:+1123456789" className="hover:text-brand-primary transition-colors">+1 123 456 789</a>
              </span>
              <span className="flex items-center gap-2.5">
                <Mail size={18} className="text-brand-accent shrink-0" />
                <a href="mailto:info@friendlyplumbing.com" className="hover:text-brand-primary transition-colors">info@friendlyplumbing.com</a>
              </span>
            </div>
          </div>

          {/* Opening Hours Column */}
          <div className="lg:col-span-3 md:col-span-1 flex flex-col space-y-6">
            <h4 className="font-extrabold text-brand-primary uppercase text-sm tracking-widest border-l-2 border-brand-accent pl-3">
              Opening Hours
            </h4>
            <div className="flex flex-col space-y-4 text-sm font-semibold text-brand-muted">
              <span className="flex items-start gap-2.5">
                <Clock size={18} className="text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-brand-primary font-bold">Mon - Sat</p>
                  <p className="font-light text-xs mt-0.5">8:00 AM - 6:00 PM</p>
                </div>
              </span>
              <span className="flex items-start gap-2.5">
                <Clock size={18} className="text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-brand-primary font-bold">Sunday</p>
                  <p className="font-light text-xs mt-0.5">Closed (Available for Emergency Only)</p>
                </div>
              </span>
            </div>
          </div>

        </div>

        {/* Footer Bottom Copyright Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-xs font-semibold text-brand-muted uppercase tracking-wider">
          <p>© Copyright 2026. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-primary transition-colors">Terms & Conditions</a>
            <span className="text-gray-200">|</span>
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
