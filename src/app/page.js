"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import ProjectShowcase from "../components/ProjectShowcase";
import ExperienceTimeline from "../components/ExperienceTimeline";
import ContactSection from "../components/ContactSection";
import ScrollSection from "../components/ScrollSection";

export default function Home() {
  return (
    <div style={{ backgroundColor: "#ffffff" }}>
      <Navbar />

      <main className="scroll-snap-container">
        <ScrollSection id="hero">
          <Hero />
        </ScrollSection>

        <ScrollSection id="about" style={{ background: "#f8fafc" }}>
          <About />
        </ScrollSection>

        <ScrollSection id="projects">
          <ProjectShowcase />
        </ScrollSection>

        <ScrollSection id="experience" style={{ background: "#f8fafc" }}>
          <ExperienceTimeline />
        </ScrollSection>

        <ScrollSection id="contact">
          <ContactSection />
        </ScrollSection>
      </main>
    </div>
  );
}
