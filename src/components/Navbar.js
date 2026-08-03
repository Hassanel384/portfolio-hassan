"use client";

import React, { useState } from "react";
import { Download, Sparkles, Menu, X } from "lucide-react";
import { personalInfo } from "../data/projectsData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <a href="#hero" className="nav-logo" onClick={() => setMobileMenuOpen(false)}>
          <Sparkles className="w-5 h-5" style={{ color: "#2563eb" }} />
          Portfolio
        </a>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li><a href="#about">À propos</a></li>
          <li><a href="#projects">Réalisations</a></li>
          <li><a href="#experience">Parcours CV</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {/* Desktop CV Button */}
          <a
            href={personalInfo.cvPath}
            download="Hassan_ELOUAKHCHACHI_CV.pdf"
            className="btn-primary desktop-cv-btn"
            style={{ padding: "8px 16px", fontSize: "0.85rem" }}
          >
            <Download size={16} />
            CV
          </a>

          {/* Mobile Hamburger Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-dropdown">
          <ul>
            <li>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>À propos</a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Réalisations</a>
            </li>
            <li>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Parcours CV</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </li>
            <li style={{ marginTop: "8px" }}>
              <a
                href={personalInfo.cvPath}
                download="Hassan_ELOUAKHCHACHI_CV.pdf"
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Download size={16} /> Télécharger mon CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
