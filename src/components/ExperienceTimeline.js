"use client";

import React from "react";
import { experiences, education } from "../data/projectsData";
import { Briefcase, GraduationCap } from "lucide-react";

export default function ExperienceTimeline() {
  return (
    <div className="container">
      <div className="section-header">
        <h2>Parcours Professionnel & Formation</h2>
        <p>Retracez mes expériences en Marketing Digital, Développement E-commerce & SEO d'après mon CV</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}>
        <div>
          <h3 style={{ fontSize: "1.25rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px", color: "#0f172a" }}>
            <Briefcase size={20} style={{ color: "#2563eb" }} /> Expériences Professionnelles
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {experiences.map((exp, index) => (
              <div key={index} className="glass-card" style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "1.05rem", color: "#2563eb" }}>{exp.role}</h4>
                  <span className="tag" style={{ fontSize: "0.77rem" }}>{exp.period}</span>
                </div>
                <p style={{ fontWeight: "700", color: "#0f172a", marginBottom: "8px", fontSize: "0.92rem" }}>{exp.company}</p>
                <ul style={{ listStyle: "none", color: "#475569", fontSize: "0.87rem" }}>
                  {exp.tasks.map((task, i) => (
                    <li key={i} style={{ marginBottom: "5px", paddingLeft: "14px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "#059669" }}>•</span>{task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: "1.25rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px", color: "#0f172a" }}>
            <GraduationCap size={20} style={{ color: "#059669" }} /> Diplômes & Formation
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {education.map((edu, index) => (
              <div key={index} className="glass-card" style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "1rem", color: "#0f172a" }}>{edu.degree}</h4>
                  <span className="tag tag-emerald" style={{ fontSize: "0.77rem" }}>{edu.year}</span>
                </div>
                <p style={{ color: "#475569", fontSize: "0.88rem" }}>{edu.school}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
