"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProjectShowcase from "../components/ProjectShowcase";
import ExperienceTimeline from "../components/ExperienceTimeline";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#ffffff" }}>
      <Navbar />
      <Hero />
      <ProjectShowcase />
      <ExperienceTimeline />
      <ContactSection />
    </main>
  );
}
