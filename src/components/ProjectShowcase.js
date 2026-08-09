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
    <div className="container">
      <div className="section-header" style={{ marginBottom: "28px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "12px" }} className="tag">
          <Sparkles size={14} style={{ color: "#2563eb" }} /> Réalisations Phares & Maquettes Projet
        </div>
        <h2>Projets & Démo Expériences</h2>
        <p>
          Démonstration visuelle et vidéo complète des deux projets d'envergure réalisés pour <strong>Talya Jewelry</strong> et <strong>CLARITAS</strong>.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
        {projects.map((project) => {
          const currentTab = activeTabMap[project.id] || "images";

          return (
            <div key={project.id} className="glass-card" style={{ padding: "24px" }}>
              {/* Project Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
                <div>
                  <span className="tag tag-emerald" style={{ marginBottom: "8px", display: "inline-block" }}>
                    {project.company} • {project.period}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "4px", color: "#0f172a" }}>{project.title}</h3>
                  <p style={{ color: "#2563eb", fontWeight: "600", fontSize: "0.95rem" }}>Rôle : {project.role}</p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag" style={{ fontSize: "0.78rem" }}>{tag}</span>
                  ))}
                </div>
              </div>

              <p style={{ color: "#475569", fontSize: "0.98rem", marginBottom: "18px", lineHeight: "1.6" }}>
                {project.description}
              </p>

              {/* Highlights List */}
              <div style={{ background: "#f1f5f9", padding: "16px", borderRadius: "10px", marginBottom: "20px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ fontSize: "0.95rem", color: "#0f172a", marginBottom: "10px" }}>Réalisations & Actions Clés :</h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
                  {project.highlights.map((item, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: "#334155", fontSize: "0.88rem", lineHeight: "1.4" }}>
                      <CheckCircle2 size={16} style={{ color: "#059669", flexShrink: 0, marginTop: "2px" }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Media Switcher Tabs */}
              <div className="media-tabs-container" style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
                <button
                  className={`code-tab-btn ${currentTab === "images" ? "active" : ""}`}
                  onClick={() => handleTabChange(project.id, "images")}
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", padding: "8px 14px" }}
                >
                  <ImageIcon size={16} /> Captures ({project.images.length})
                </button>
                <button
                  className={`code-tab-btn ${currentTab === "videos" ? "active" : ""}`}
                  onClick={() => handleTabChange(project.id, "videos")}
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", padding: "8px 14px" }}
                >
                  <Video size={16} /> Vidéos Démo ({project.videos.length})
                </button>
              </div>

              {/* Images Grid */}
              {currentTab === "images" && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "12px" }}>
                  {project.images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleOpenMedia(img, "image")}
                      style={{
                        position: "relative",
                        borderRadius: "10px",
                        overflow: "hidden",
                        border: "1px solid #e2e8f0",
                        cursor: "pointer",
                        height: "140px",
                        background: "#ffffff"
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
                        padding: "8px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end"
                      }}>
                        <span style={{ fontSize: "0.78rem", fontWeight: "600", color: "#ffffff", display: "flex", alignItems: "center", gap: "4px" }}>
                          <Eye size={12} style={{ color: "#60a5fa" }} /> {img.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Videos Grid */}
              {currentTab === "videos" && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
                  {project.videos.map((vid, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleOpenMedia(vid, "video")}
                      style={{
                        position: "relative",
                        borderRadius: "10px",
                        overflow: "hidden",
                        border: "1px solid #e2e8f0",
                        cursor: "pointer",
                        height: "140px",
                        background: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "10px"
                      }}
                    >
                      <div style={{ textAlign: "center", zIndex: 2 }}>
                        <div style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          background: "#eff6ff",
                          border: "1px solid #2563eb",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          margin: "0 auto 8px auto"
                        }}>
                          <Play size={18} style={{ color: "#2563eb", marginLeft: "2px" }} />
                        </div>
                        <p style={{ fontSize: "0.82rem", fontWeight: "600", color: "#0f172a" }}>{vid.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          );
        })}
      </div>

      <MediaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mediaItem={selectedMedia}
      />
    </div>
  );
}
