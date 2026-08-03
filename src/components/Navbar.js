"use client";

import React, { useState } from "react";
import { Download, Menu, X, Sparkles } from "lucide-react";
import { personalInfo } from "../data/projectsData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <a href="#hero" className="nav-logo">
          <Sparkles className="w-5 h-5 text-gold" style={{ color: "var(--accent-gold)" }} />
          Hassan <span>ELOUAKHCHACHI</span>
        </a>

        <ul className="nav-links">
          <li><a href="#about">À propos</a></li>
          <li><a href="#projects">Réalisations (Talya & Claritas)</a></li>
          <li><a href="#experience">Parcours CV</a></li>
          <li><a href="#react-code">Code & React</a></li>
          <li><a href="#deployment">Déploiement Web</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <a
            href={personalInfo.cvPath}
            download="Hassan_ELOUAKHCHACHI_CV.pdf"
            className="btn-primary"
            style={{ padding: "10px 18px", fontSize: "0.88rem" }}
          >
            <Download size={16} />
            Télécharger CV
          </a>
        </div>
      </div>
    </nav>
  );
}
