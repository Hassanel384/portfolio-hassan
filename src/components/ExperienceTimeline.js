"use client";

import React from "react";
import { experiences, education } from "../data/projectsData";
import { Briefcase, GraduationCap } from "lucide-react";

export default function ExperienceTimeline() {
  return (
    <div className="container">
      <div className="section-header" style={{ marginBottom: "32px" }}>
        <h2>Parcours Professionnel & Formation</h2>
        <p>Retracez mes expériences en Marketing Digital, Développement E-commerce & SEO d'après mon CV</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
        
        {/* Experiences Column */}
        <div>
          <h3 style={{ fontSize: "1.3rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px", color: "#0f172a" }}>
            <Briefcase style={{ color: "#2563eb" }} size={20} /> Expériences Professionnelles
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {experiences.map((exp, index) => (
              <div key={index} className="glass-card" style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "1.1rem", color: "#2563eb" }}>{exp.role}</h4>
                  <span className="tag" style={{ fontSize: "0.78rem" }}>{exp.period}</span>
                </div>

                <p style={{ fontWeight: "700", color: "#0f172a", marginBottom: "8px", fontSize: "0.95rem" }}>{exp.company}</p>
                
                <ul style={{ listStyleType: "none", color: "#475569", fontSize: "0.88rem" }}>
                  {exp.tasks.map((task, taskIdx) => (
                    <li key={taskIdx} style={{ marginBottom: "6px", paddingLeft: "14px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "#059669" }}>•</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <h3 style={{ fontSize: "1.3rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px", color: "#0f172a" }}>
            <GraduationCap style={{ color: "#059669" }} size={20} /> Diplômes & Formation
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {education.map((edu, index) => (
              <div key={index} className="glass-card" style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "1.05rem", color: "#0f172a" }}>{edu.degree}</h4>
                  <span className="tag tag-emerald" style={{ fontSize: "0.78rem" }}>{edu.year}</span>
                </div>
                <p style={{ color: "#475569", fontSize: "0.9rem" }}>{edu.school}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
