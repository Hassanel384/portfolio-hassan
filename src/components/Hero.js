"use client";

import React from "react";
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Code, Globe, Megaphone, Palette } from "lucide-react";
import { personalInfo, skills } from "../data/projectsData";

export default function Hero() {
  return (
    <section id="hero" style={{ paddingTop: "140px", paddingBottom: "80px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px", alignItems: "center" }}>
          
          <div style={{ textTransform: "uppercase" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "20px" }} className="tag tag-emerald">
              <span>● Disponible pour de nouvelles opportunités</span>
            </div>

            <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", marginBottom: "20px", textTransform: "none" }}>
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", color: "var(--accent-gold-light)", fontWeight: "600", marginBottom: "24px", textTransform: "none" }}>
              {personalInfo.title}
            </h2>

            <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: "800px", marginBottom: "36px", textTransform: "none", lineHeight: "1.7" }}>
              {personalInfo.profileSummary}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "48px" }}>
              <a href="#projects" className="btn-primary">
                Découvrir mes Réalisations <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-secondary">
                Me Contacter <Mail size={18} />
              </a>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", color: "var(--text-muted)", fontSize: "0.95rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <MapPin size={18} style={{ color: "var(--accent-gold)" }} /> {personalInfo.location}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Mail size={18} style={{ color: "var(--accent-gold)" }} /> {personalInfo.email}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Phone size={18} style={{ color: "var(--accent-gold)" }} /> {personalInfo.phone}
              </span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-gold)", textDecoration: "none" }}>
                <Linkedin size={18} /> LinkedIn Profile
              </a>
            </div>

          </div>

        </div>

        {/* Skills Section Highlight */}
        <div id="about" style={{ marginTop: "90px" }}>
          <div className="section-header" style={{ marginBottom: "40px" }}>
            <h2>Mes Compétences Clés</h2>
            <p>Une synergie entre Développement Web, Webmarketing 360°, E-commerce & UI/UX Design</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {skills.map((skillGroup, index) => (
              <div key={index} className="glass-card" style={{ padding: "28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  {index === 0 && <Code size={24} style={{ color: "var(--accent-gold)" }} />}
                  {index === 1 && <Megaphone size={24} style={{ color: "var(--accent-emerald)" }} />}
                  {index === 2 && <Palette size={24} style={{ color: "var(--accent-blue)" }} />}
                  {index === 3 && <Globe size={24} style={{ color: "var(--accent-purple)" }} />}
                  <h3 style={{ fontSize: "1.15rem" }}>{skillGroup.category}</h3>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {skillGroup.items.map((item, itemIdx) => (
                    <span key={itemIdx} className="tag" style={{ fontSize: "0.8rem" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
