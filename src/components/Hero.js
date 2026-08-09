"use client";

import React from "react";
import { ArrowRight, Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { personalInfo } from "../data/projectsData";

export default function Hero() {
  return (
    <div className="container">
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px", alignItems: "center" }}>
        
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "16px" }} className="tag tag-emerald">
            <span>● Disponible pour de nouvelles opportunités</span>
          </div>

          <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", marginBottom: "16px" }}>
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <h2 style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)", color: "#2563eb", fontWeight: "600", marginBottom: "20px" }}>
            {personalInfo.title}
          </h2>

          <p style={{ fontSize: "1.05rem", color: "#475569", maxWidth: "800px", marginBottom: "32px", lineHeight: "1.7" }}>
            {personalInfo.profileSummary}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "36px" }}>
            <a href="#projects" className="btn-primary">
              Découvrir mes Réalisations <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-secondary">
              Me Contacter <Mail size={18} />
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", color: "#475569", fontSize: "0.92rem", fontWeight: "500" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <MapPin size={18} style={{ color: "#2563eb" }} /> {personalInfo.location}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Mail size={18} style={{ color: "#2563eb" }} /> {personalInfo.email}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Phone size={18} style={{ color: "#2563eb" }} /> {personalInfo.phone}
            </span>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#2563eb", textDecoration: "none" }}>
              <Linkedin size={18} /> Profil LinkedIn
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
