"use client";

import React, { useState } from "react";
import { Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "leak-detection",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: "", email: "", phone: "", service: "leak-detection", message: "" });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 bg-brand-primary text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl">
            {/* Ambient Background Circle Decor */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-accent/10 pointer-events-none"></div>
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-brand-accent/10 pointer-events-none"></div>

            <div className="space-y-8 z-10">
              <div className="space-y-3">
                <span className="text-brand-accent font-black uppercase text-xs tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  Get In Touch
                </span>
                <h3 className="text-3xl font-black uppercase leading-tight">
                  Ready To Fix Your Plumbing?
                </h3>
                <p className="text-white/70 text-sm leading-relaxed font-light">
                  Reach out to us directly or fill out the booking form. Our service managers will contact you within 15 minutes.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent shrink-0">
                    <Phone size={20} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 font-bold uppercase tracking-wider">Call Us 24/7</p>
                    <a href="tel:+1123456789" className="text-lg font-black hover:text-brand-accent transition-colors">+1 123 456 789</a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 font-bold uppercase tracking-wider">Email Us</p>
                    <a href="mailto:info@friendlyplumbing.com" className="text-lg font-black hover:text-brand-accent transition-colors">info@friendlyplumbing.com</a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 font-bold uppercase tracking-wider">Office Location</p>
                    <span className="text-sm font-semibold">123 Flow Street, California, USA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 z-10 mt-8 text-xs font-semibold tracking-wider text-white/60 uppercase">
              Average response time: &lt; 15 minutes
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7 bg-brand-light rounded-3xl p-8 md:p-10 border border-gray-100/50 shadow-sm flex flex-col justify-center">
            
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center space-y-4 py-8"
              >
                <div className="w-20 h-20 rounded-full bg-brand-accent/20 text-brand-primary flex items-center justify-center shadow-lg">
                  <CheckCircle size={44} className="stroke-[2.5]" />
                </div>
                <h3 className="text-2xl font-black text-brand-primary uppercase tracking-wide">
                  Booking Confirmed!
                </h3>
                <p className="text-brand-muted text-sm max-w-sm font-light">
                  Thank you for choosing Plumbin. We have received your request and a dispatcher will call you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-brand-primary uppercase tracking-wide">
                    Book An Appointment
                  </h3>
                  <p className="text-brand-muted text-xs font-semibold uppercase tracking-wider">
                    No hidden fees. Flat-rate pricing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-brand-primary">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-brand-primary font-medium"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-brand-primary">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (123) 456-7890"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-brand-primary font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-brand-primary">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-brand-primary font-medium"
                    />
                  </div>

                  {/* Service type Selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-brand-primary">Select Service</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-brand-primary font-semibold"
                    >
                      <option value="leak-detection">Leak Detection & Repair</option>
                      <option value="faucet-install">Faucet & Fixture Installation</option>
                      <option value="drain-unblocking">Drain Cleaning & Unblocking</option>
                      <option value="emergency">Emergency Pipe Assistance</option>
                      <option value="other">Other Plumbing Service</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-wider text-brand-primary">Describe The Problem</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Briefly describe what needs fixing..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all text-brand-primary font-medium resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-brand-primary text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-accent hover:text-brand-primary transition-all duration-300 shadow-md hover:shadow-brand-accent/10 uppercase text-xs tracking-wider"
                >
                  Send Booking Request
                  <Send size={14} />
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
