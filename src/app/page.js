"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProjectShowcase from "../components/ProjectShowcase";
import ExperienceTimeline from "../components/ExperienceTimeline";
import CodeExplainer from "../components/CodeExplainer";
import DeploymentGuide from "../components/DeploymentGuide";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProjectShowcase />
      <ExperienceTimeline />
      <CodeExplainer />
      <DeploymentGuide />
      <ContactSection />
    </main>
  );
}
