"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Utility Bar (Stays at the very top, scrolls away) */}
      <div className="w-full bg-brand-dark text-white/80 text-xs py-2.5 px-4 border-b border-white/5 hidden sm:block relative z-30">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 hover:text-brand-accent transition-colors">
              <Mail size={13} className="text-brand-accent" />
              info@friendlyplumbing.com
            </span>
            <span className="flex items-center gap-2 hover:text-brand-accent transition-colors">
              <MapPin size={13} className="text-brand-accent" />
              California, USA
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/40">Follow Us:</span>
            <a href="#" className="hover:text-brand-accent transition-colors" aria-label="Facebook">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-accent transition-colors" aria-label="Twitter">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-accent transition-colors" aria-label="Instagram">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.315 2c2.43 0 2.784.01 3.71.054.937.04 1.612.188 2.185.41.592.23 1.094.538 1.594 1.04.5.5.807 1 1.037 1.593.223.574.37 1.25.41 2.18.04.925.049 1.282.049 3.712 0 2.43-.009 2.784-.048 3.71-.04.938-.187 1.613-.41 2.186-.23.592-.538 1.094-1.038 1.594-.5.5-1.002.808-1.593 1.038-.574.222-1.25.369-2.185.41-.925.04-1.281.049-3.71.049-2.43 0-2.78-.009-3.711-.048-.937-.04-1.613-.188-2.186-.41-.592-.23-1.094-.539-1.594-1.039-.5-.5-.808-1-1.039-1.593-.222-.574-.369-1.25-.41-2.185-.04-.925-.049-1.282-.049-3.71 0-2.43.009-2.783.048-3.71.04-.937.188-1.613.41-2.186.23-.592.539-1.094 1.039-1.594.5-.5 1-.808 1.593-1.039.574-.222 1.25-.369 2.185-.41.925-.04 1.282-.049 3.711-.049zm-.315 2c-2.404 0-2.686.01-3.631.053-.886.04-1.366.188-1.686.313-.424.164-.726.36-1.043.678-.319.319-.515.621-.679 1.043-.125.32-.273.8-.313 1.686-.039.945-.048 1.227-.048 3.631 0 2.404.009 2.686.048 3.631.04.886.188 1.366.313 1.686.164.424.36.726.678 1.043.319.319.621.515 1.043.679.32.125.8.273 1.686.313.945.039 1.227.048 3.631.048 2.404 0 2.686-.009 3.631-.048.886-.04 1.366-.188 1.686-.313.424-.164.726-.36 1.043-.678.319-.319.515-.621.679-1.043.125-.32.273-.8.313-1.686.039-.945.048-1.227.048-3.631 0-2.404-.009-2.686-.048-3.631-.04-.886-.188-1.366-.313-1.686-.164-.424-.36-.726-.678-1.043-.319-.319-.621-.515-1.043-.679-.32-.125-.8-.273-1.686-.313-.945-.039-1.227-.048-3.631-.048zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="hover:text-brand-accent transition-colors" aria-label="LinkedIn">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation (Sticky header) */}
      <header
        className={`w-full sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-brand-primary/95 backdrop-blur-md shadow-lg border-white/5 py-3"
            : "bg-brand-primary border-white/5 py-5"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="bg-brand-accent text-brand-primary p-2 rounded-xl font-bold flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5.5 h-5.5"
              >
                <path d="M19.427 15.428a2 2 0 0 0-1.022-.547l-2.387-.477a6 6 0 0 0-3.86.517l-.318.158a6 6 0 0 1-3.86.517L5.605 15.15a2 2 0 0 1-1.177-3.11l.03-.041a6.002 6.002 0 0 0 .546-6.735l-.158-.318a6.002 6.002 0 0 1 .547-6.735L6.347.962a2 2 0 0 1 3.11-1.177l.041.03a6 6 0 0 0 6.735.546l.318-.158a6.002 6.002 0 0 1 6.735.547l.95.95a2 2 0 0 1-1.177 3.11l-.041-.03a6.002 6.002 0 0 0-6.735-.546l-.318.158a6.002 6.002 0 0 1-6.735-.547l-.95-.95a2 2 0 0 1 1.177-3.11l.041.03a6.002 6.002 0 0 0 6.735.546l.318-.158a6.002 6.002 0 0 1 6.735.547l.95.95a2 2 0 0 1-1.177 3.11z" />
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
              </svg>
            </div>
            <span className="text-xl md:text-2xl font-black tracking-wider text-white">
              PLUMBIN<span className="text-brand-accent">.</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Home", "About Us", "Our Services", "Our Projects", "Contact"].map((item) => {
              const href = `#${item.toLowerCase().replace(" ", "")}`;
              return (
                <Link
                  key={item}
                  href={href === "#aboutus" ? "#about" : href}
                  className="text-sm font-bold uppercase tracking-wider text-white/80 hover:text-brand-accent transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-accent hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </Link>
              );
            })}
          </div>

          {/* Desktop Call CTA Button */}
          <div className="hidden md:block">
            <a
              href="tel:+1123456789"
              className="bg-brand-accent text-brand-primary font-black px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white hover:shadow-white/10 transition-all duration-300 text-xs uppercase tracking-wider shadow-md"
            >
              <Phone size={14} fill="currentColor" />
              <span>+1 123 456 789</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white hover:text-brand-accent p-2 rounded-lg bg-white/5 border border-white/10 transition-all focus:outline-none"
            aria-label="Open sidebar"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Slide-in Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            />

            {/* Sidebar Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
              className="fixed top-0 right-0 h-full w-[300px] bg-brand-primary bg-grid-pattern text-white z-55 shadow-2xl border-l border-white/5 p-6 flex flex-col justify-between md:hidden"
            >
              {/* Top Drawer Row */}
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black tracking-wider uppercase text-white/95">
                    Navigation<span className="text-brand-accent">.</span>
                  </span>
                  
                  {/* Close button */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white hover:text-brand-accent border border-white/10 transition-all focus:outline-none"
                    aria-label="Close sidebar"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Nav Links */}
                <div className="flex flex-col space-y-4">
                  {["Home", "About Us", "Our Services", "Our Projects", "Contact"].map((item) => {
                    const href = `#${item.toLowerCase().replace(" ", "")}`;
                    return (
                      <Link
                        key={item}
                        href={href === "#aboutus" ? "#about" : href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between text-base font-extrabold uppercase tracking-wide py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 hover:text-brand-accent transition-all duration-200 border border-white/5"
                      >
                        <span>{item}</span>
                        <ArrowRight size={16} className="text-white/20 group-hover:text-brand-accent" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Drawer Row (Contact Info) */}
              <div className="space-y-6 pt-6 border-t border-white/10">
                <div className="space-y-3.5 text-xs text-white/70">
                  <div className="flex items-center gap-3">
                    <Phone size={14} className="text-brand-accent" />
                    <a href="tel:+1123456789" className="font-extrabold text-white text-sm hover:text-brand-accent transition-colors">+1 123 456 789</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={14} className="text-brand-accent" />
                    <span>info@friendlyplumbing.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={14} className="text-brand-accent" />
                    <span>California, USA</span>
                  </div>
                </div>

                {/* Instant Book CTA */}
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-brand-accent text-brand-primary font-black py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-white transition-all duration-300 text-xs uppercase tracking-wider shadow-lg shadow-brand-accent/10"
                >
                  Book Appointment Now
                </a>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
