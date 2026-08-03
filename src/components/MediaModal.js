"use client";

import React, { useEffect } from "react";
import { X, PlayCircle, Image as ImageIcon } from "lucide-react";

export default function MediaModal({ isOpen, onClose, mediaItem }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mediaItem) return null;

  const isVideo = mediaItem.type === "video" || mediaItem.src?.endsWith(".mp4");

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {isVideo ? (
              <PlayCircle size={20} style={{ color: "var(--accent-gold)" }} />
            ) : (
              <ImageIcon size={20} style={{ color: "var(--accent-emerald)" }} />
            )}
            <h4 style={{ fontSize: "1.1rem" }}>{mediaItem.title || "Aperçu Média"}</h4>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Fermer">
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          {isVideo ? (
            <video
              src={mediaItem.src}
              controls
              autoPlay
              playsInline
              style={{ width: "100%", maxHeight: "75vh" }}
            >
              Votre navigateur ne supporte pas la lecture vidéo MP4.
            </video>
          ) : (
            <img
              src={mediaItem.src}
              alt={mediaItem.title || "Aperçu de la réalisation"}
              style={{ objectFit: "contain" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
