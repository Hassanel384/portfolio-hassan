"use client";

import React from "react";
import { Code, Globe, Megaphone, Palette } from "lucide-react";
import { skills } from "../data/projectsData";

export default function About() {
  return (
    <div className="container">
      <div className="section-header" style={{ marginBottom: "36px" }}>
        <h2>Mes Compétences Clés</h2>
        <p>Une synergie entre Développement Web, Webmarketing 360°, E-commerce & UI/UX Design</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
        {skills.map((skillGroup, index) => (
          <div key={index} className="glass-card" style={{ padding: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              {index === 0 && <Code size={22} style={{ color: "#2563eb" }} />}
              {index === 1 && <Megaphone size={22} style={{ color: "#059669" }} />}
              {index === 2 && <Palette size={22} style={{ color: "#d97706" }} />}
              {index === 3 && <Globe size={22} style={{ color: "#7c3aed" }} />}
              <h3 style={{ fontSize: "1.1rem", color: "#0f172a" }}>{skillGroup.category}</h3>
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
  );
}
