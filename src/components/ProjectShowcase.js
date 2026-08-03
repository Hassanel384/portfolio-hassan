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
    <section id="projects" style={{ padding: "90px 0", background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
      <div className="container">
        <div className="section-header">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "16px" }} className="tag">
            <Sparkles size={14} style={{ color: "#2563eb" }} /> Réalisations Phares & Maquettes Projet
          </div>
          <h2>Projets & Démo Expériences</h2>
          <p>
            Démonstration visuelle et vidéo complète des deux projets d'envergure réalisés pour <strong>Talya Jewelry</strong> et <strong>CLARITAS</strong>.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "50px" }}>
          {projects.map((project) => {
            const currentTab = activeTabMap[project.id] || "images";

            return (
              <div key={project.id} className="glass-card">
                {/* Project Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "20px" }}>
                  <div>
                    <span className="tag tag-emerald" style={{ marginBottom: "12px", display: "inline-block" }}>
                      {project.company} • {project.period}
                    </span>
                    <h3 style={{ fontSize: "1.7rem", marginBottom: "8px", color: "#0f172a" }}>{project.title}</h3>
                    <p style={{ color: "#2563eb", fontWeight: "600" }}>Rôle : {project.role}</p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <p style={{ color: "#475569", fontSize: "1.02rem", marginBottom: "24px", lineHeight: "1.7" }}>
                  {project.description}
                </p>

                {/* Highlights List */}
                <div style={{ background: "#f1f5f9", padding: "18px", borderRadius: "12px", marginBottom: "28px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
                  <h4 style={{ fontSize: "1rem", color: "#0f172a", marginBottom: "14px" }}>Réalisations & Actions Clés :</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
                    {project.highlights.map((item, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#334155", fontSize: "0.93rem", lineHeight: "1.5" }}>
                        <CheckCircle2 size={18} style={{ color: "#059669", flexShrink: 0, marginTop: "2px" }} />
                        <span style={{ wordBreak: "break-word" }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Media Switcher Tabs */}
                <div className="media-tabs-container" style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
                  <button
                    className={`code-tab-btn ${currentTab === "images" ? "active" : ""}`}
                    onClick={() => handleTabChange(project.id, "images")}
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px", textAlign: "center" }}
                  >
                    <ImageIcon size={18} /> Captures d'Écran & Dashboards ({project.images.length})
                  </button>
                  <button
                    className={`code-tab-btn ${currentTab === "videos" ? "active" : ""}`}
                    onClick={() => handleTabChange(project.id, "videos")}
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px", textAlign: "center" }}
                  >
                    <Video size={18} /> Vidéos & Démo Mobile ({project.videos.length})
                  </button>
                </div>

                {/* Images Grid */}
                {currentTab === "images" && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
                    {project.images.map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleOpenMedia(img, "image")}
                        style={{
                          position: "relative",
                          borderRadius: "12px",
                          overflow: "hidden",
                          border: "1px solid #e2e8f0",
                          cursor: "pointer",
                          height: "180px",
                          background: "#ffffff",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.04)"
                        }}
                      >
                        <img
                          src={img.src}
                          alt={img.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />
                        <div style={{
                          position: "absolute",
                          inset: 0,
                          background: "linear-gradient(to top, rgba(15,23,42,0.85) 0%, transparent 60%)",
                          padding: "12px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end"
                        }}>
                          <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#ffffff", display: "flex", alignItems: "center", gap: "6px" }}>
                            <Eye size={14} style={{ color: "#60a5fa" }} /> {img.title}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Videos Grid */}
                {currentTab === "videos" && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
                    {project.videos.map((vid, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleOpenMedia(vid, "video")}
                        style={{
                          position: "relative",
                          borderRadius: "12px",
                          overflow: "hidden",
                          border: "1px solid #e2e8f0",
                          cursor: "pointer",
                          height: "190px",
                          background: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                          padding: "12px"
                        }}
                      >
                        <div style={{ textAlign: "center", zIndex: 2 }}>
                          <div style={{
                            width: "50px",
                            height: "50px",
                            borderRadius: "50%",
                            background: "#eff6ff",
                            border: "1px solid #2563eb",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 10px auto"
                          }}>
                            <Play size={22} style={{ color: "#2563eb", marginLeft: "4px" }} />
                          </div>
                          <p style={{ fontSize: "0.88rem", fontWeight: "600", color: "#0f172a" }}>{vid.title}</p>
                          <span className="tag" style={{ fontSize: "0.75rem", marginTop: "8px", background: "#f1f5f9" }}>Cliquer pour lire</span>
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
