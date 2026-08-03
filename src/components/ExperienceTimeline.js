"use client";

import React from "react";
import { experiences, education } from "../data/projectsData";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";

export default function ExperienceTimeline() {
  return (
    <section id="experience" style={{ padding: "90px 0", background: "rgba(0,0,0,0.2)" }}>
      <div className="container">
        <div className="section-header">
          <h2>Parcours Professionnel & Formation</h2>
          <p>Retracez mes expériences en Marketing Digital, Développement E-commerce & SEO d'après mon CV</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
          
          {/* Experiences Column */}
          <div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "32px", display: "flex", alignItems: "center", gap: "12px" }}>
              <Briefcase style={{ color: "var(--accent-gold)" }} /> Expériences Professionnelles
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {experiences.map((exp, index) => (
                <div key={index} className="glass-card" style={{ padding: "28px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
                    <h4 style={{ fontSize: "1.2rem", color: "var(--accent-gold-light)" }}>{exp.role}</h4>
                    <span className="tag" style={{ fontSize: "0.8rem" }}>{exp.period}</span>
                  </div>

                  <p style={{ fontWeight: "700", color: "#fff", marginBottom: "12px" }}>{exp.company}</p>
                  
                  <ul style={{ listStyleType: "none", color: "var(--text-muted)", fontSize: "0.95rem" }}>
                    {exp.tasks.map((task, taskIdx) => (
                      <li key={taskIdx} style={{ marginBottom: "8px", paddingLeft: "16px", position: "relative" }}>
                        <span style={{ position: "absolute", left: 0, color: "var(--accent-emerald)" }}>•</span>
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
            <h3 style={{ fontSize: "1.5rem", marginBottom: "32px", display: "flex", alignItems: "center", gap: "12px" }}>
              <GraduationCap style={{ color: "var(--accent-emerald)" }} /> Diplômes & Formation
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {education.map((edu, index) => (
                <div key={index} className="glass-card" style={{ padding: "28px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
                    <h4 style={{ fontSize: "1.15rem" }}>{edu.degree}</h4>
                    <span className="tag tag-emerald" style={{ fontSize: "0.8rem" }}>{edu.year}</span>
                  </div>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{edu.school}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
