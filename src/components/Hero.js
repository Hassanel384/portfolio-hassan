"use client";

import React from "react";
import { ArrowRight, Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { personalInfo } from "../data/projectsData";

export default function Hero() {
  return (
    <div className="container">
      <div style={{ maxWidth: "800px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "20px" }} className="tag tag-emerald">
          <span>● Disponible pour de nouvelles opportunités</span>
        </div>

        <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", marginBottom: "18px" }}>
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        <h2 style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)", color: "#2563eb", fontWeight: "600", marginBottom: "22px" }}>
          {personalInfo.title}
        </h2>

        <p style={{ fontSize: "1.08rem", color: "#475569", marginBottom: "32px", lineHeight: "1.75" }}>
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

        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", color: "#475569", fontSize: "0.93rem", fontWeight: "500" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <MapPin size={17} style={{ color: "#2563eb", flexShrink: 0 }} /> {personalInfo.location}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Mail size={17} style={{ color: "#2563eb", flexShrink: 0 }} /> {personalInfo.email}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Phone size={17} style={{ color: "#2563eb", flexShrink: 0 }} /> {personalInfo.phone}
          </span>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#2563eb", textDecoration: "none", fontWeight: "600" }}>
            <Linkedin size={17} /> Profil LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
