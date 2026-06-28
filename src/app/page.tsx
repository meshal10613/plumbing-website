import React from "react";
import { Navbar } from "@/components/custom/Navbar";
import { Hero } from "@/components/custom/Hero";
import { About } from "@/components/custom/About";
import { Services } from "@/components/custom/Services";
import { Process } from "@/components/custom/Process";
import { Projects } from "@/components/custom/Projects";
import { Testimonials } from "@/components/custom/Testimonials";
import { Blog } from "@/components/custom/Blog";
import { Contact } from "@/components/custom/Contact";
import { EmergencyCTA } from "@/components/custom/EmergencyCTA";
import { Footer } from "@/components/custom/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Layout Sections */}
      <main className="flex-grow">
        {/* Hero Banner */}
        <Hero />

        {/* About Section & Stats */}
        <About />

        {/* Services Showcase */}
        <Services />

        {/* Operational Process Guides */}
        <Process />

        {/* Showcase Gallery */}
        <Projects />

        {/* Client Testimonials */}
        <Testimonials />

        {/* Latest Blog Insights */}
        <Blog />

        {/* Interactive Booking Contact Form */}
        <Contact />

        {/* Hotlines CTA Banner */}
        <EmergencyCTA />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}
