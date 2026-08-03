"use client";

import React, { useState } from "react";
import { projects } from "../data/projectsData";
import { Eye, Play, Sparkles, CheckCircle2, Video, Image as ImageIcon } from "lucide-react";
import MediaModal from "./MediaModal";

export default function ProjectShowcase() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTabMap, setActiveTabMap] = useState({});

  const handleOpenMedia = (item, type = "image") => {
    setSelectedMedia({ ...item, type });
    setIsModalOpen(true);
  };

  const handleTabChange = (projectId, tab) => {
    setActiveTabMap((prev) => ({ ...prev, [projectId]: tab }));
  };

  return (
    <section id="projects" style={{ padding: "90px 0" }}>
      <div className="container">
        <div className="section-header">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "16px" }} className="tag">
            <Sparkles size={14} /> Réalisations Phares & Maquettes Projet
          </div>
          <h2>Projets & Démo Expériences</h2>
          <p>
            Démonstration visuelle et vidéo complète des deux projets d'envergure réalisés pour <strong>Talya Jewelry</strong> et <strong>CLARITAS</strong>.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "60px" }}>
          {projects.map((project) => {
            const currentTab = activeTabMap[project.id] || "images";

            return (
              <div key={project.id} className="glass-card" style={{ padding: "36px" }}>
                {/* Project Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px", marginBottom: "24px" }}>
                  <div>
                    <span className="tag tag-emerald" style={{ marginBottom: "12px", display: "inline-block" }}>
                      {project.company} • {project.period}
                    </span>
                    <h3 style={{ fontSize: "1.8rem", marginBottom: "8px" }}>{project.title}</h3>
                    <p style={{ color: "var(--accent-gold-light)", fontWeight: "600" }}>Rôle : {project.role}</p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", marginBottom: "28px", lineHeight: "1.7" }}>
                  {project.description}
                </p>

                {/* Highlights List */}
                <div style={{ background: "rgba(0, 0, 0, 0.25)", padding: "20px", borderRadius: "12px", marginBottom: "32px", border: "1px solid var(--border-color)" }}>
                  <h4 style={{ fontSize: "1rem", color: "var(--accent-gold)", marginBottom: "12px" }}>Réalisations & Actions Clés :</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px" }}>
                    {project.highlights.map((item, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "var(--text-main)", fontSize: "0.95rem" }}>
                        <CheckCircle2 size={18} style={{ color: "var(--accent-emerald)", flexShrink: 0, marginTop: "2px" }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Media Switcher Tabs */}
                <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                  <button
                    className={`code-tab-btn ${currentTab === "images" ? "active" : ""}`}
                    onClick={() => handleTabChange(project.id, "images")}
                    style={{ display: "flex", alignItems: "center", gap: "8px" }}
                  >
                    <ImageIcon size={18} /> Captures d'Écran & Dashboards ({project.images.length})
                  </button>
                  <button
                    className={`code-tab-btn ${currentTab === "videos" ? "active" : ""}`}
                    onClick={() => handleTabChange(project.id, "videos")}
                    style={{ display: "flex", alignItems: "center", gap: "8px" }}
                  >
                    <Video size={18} /> Vidéos & Démo Mobile ({project.videos.length})
                  </button>
                </div>

                {/* Images Grid */}
                {currentTab === "images" && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
                    {project.images.map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleOpenMedia(img, "image")}
                        style={{
                          position: "relative",
                          borderRadius: "12px",
                          overflow: "hidden",
                          border: "1px solid var(--border-color)",
                          cursor: "pointer",
                          height: "180px",
                          background: "#000"
                        }}
                        className="glass-card"
                      >
                        <img
                          src={img.src}
                          alt={img.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85, transition: "transform 0.3s ease" }}
                          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />
                        <div style={{
                          position: "absolute",
                          inset: 0,
                          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)",
                          padding: "12px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end"
                        }}>
                          <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#fff", display: "flex", alignItems: "center", gap: "6px" }}>
                            <Eye size={14} style={{ color: "var(--accent-gold)" }} /> {img.title}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Videos Grid */}
                {currentTab === "videos" && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                    {project.videos.map((vid, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleOpenMedia(vid, "video")}
                        style={{
                          position: "relative",
                          borderRadius: "12px",
                          overflow: "hidden",
                          border: "1px solid var(--border-color)",
                          cursor: "pointer",
                          height: "200px",
                          background: "#0b0e14",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                        className="glass-card"
                      >
                        <div style={{ textAlign: "center", zIndex: 2, padding: "16px" }}>
                          <div style={{
                            width: "54px",
                            height: "54px",
                            borderRadius: "50%",
                            background: "rgba(212, 175, 55, 0.2)",
                            border: "1px solid var(--accent-gold)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 12px auto"
                          }}>
                            <Play size={24} style={{ color: "var(--accent-gold)", marginLeft: "4px" }} />
                          </div>
                          <p style={{ fontSize: "0.9rem", fontWeight: "600", color: "#fff" }}>{vid.title}</p>
                          <span className="tag" style={{ fontSize: "0.75rem", marginTop: "8px" }}>Cliquer pour lire en grand</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      <MediaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mediaItem={selectedMedia}
      />
    </section>
  );
}
