"use client";

import React, { useState } from "react";
import { personalInfo } from "../data/projectsData";
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, FileText } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ padding: "90px 0" }}>
      <div className="container">
        <div className="section-header">
          <h2>Contactez-moi</h2>
          <p>Envoyez-moi un message direct ou retrouvez mes coordonnées ci-dessous</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
          
          {/* Info Card */}
          <div className="glass-card" style={{ padding: "36px" }}>
            <h3 style={{ fontSize: "1.4rem", marginBottom: "24px" }}>Coordonnées Directes</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(212, 175, 55, 0.15)", display: "flex", alignItems: "center", justifyCenter: "center" }}>
                  <Mail size={22} style={{ color: "var(--accent-gold)", margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Email</p>
                  <a href={`mailto:${personalInfo.email}`} style={{ color: "#fff", textDecoration: "none", fontWeight: "600" }}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(16, 185, 129, 0.15)", display: "flex", alignItems: "center", justifyCenter: "center" }}>
                  <Phone size={22} style={{ color: "var(--accent-emerald)", margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Téléphone</p>
                  <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`} style={{ color: "#fff", textDecoration: "none", fontWeight: "600" }}>
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(59, 130, 246, 0.15)", display: "flex", alignItems: "center", justifyCenter: "center" }}>
                  <MapPin size={22} style={{ color: "var(--accent-blue)", margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Localisation</p>
                  <p style={{ color: "#fff", fontWeight: "600" }}>{personalInfo.location}</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(139, 92, 246, 0.15)", display: "flex", alignItems: "center", justifyCenter: "center" }}>
                  <Linkedin size={22} style={{ color: "var(--accent-purple)", margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>LinkedIn</p>
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-gold-light)", textDecoration: "none", fontWeight: "600" }}>
                    linkedin.com/in/hassan-elouakhchachi
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--border-color)" }}>
              <a href={personalInfo.cvPath} download className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                <FileText size={18} /> Télécharger mon CV au format PDF
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card" style={{ padding: "36px" }}>
            <h3 style={{ fontSize: "1.4rem", marginBottom: "24px" }}>Envoyer un Message</h3>

            {submitted ? (
              <div style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid var(--accent-emerald)", padding: "24px", borderRadius: "12px", textAlign: "center" }}>
                <CheckCircle2 size={48} style={{ color: "var(--accent-emerald)", margin: "0 auto 16px auto" }} />
                <h4 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>Message bien envoyé !</h4>
                <p style={{ color: "var(--text-muted)" }}>Merci pour votre intérêt. Je vous répondrai dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "8px" }}>Nom & Prénom / Entreprise</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Jean Dupont"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#090c14",
                      border: "1px solid var(--border-color)",
                      borderRadius: "8px",
                      color: "#fff",
                      fontFamily: "inherit"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "8px" }}>Votre Adresse Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nom@entreprise.com"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#090c14",
                      border: "1px solid var(--border-color)",
                      borderRadius: "8px",
                      color: "#fff",
                      fontFamily: "inherit"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "8px" }}>Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Bonjour Hassan, j'ai révisé votre portfolio et souhaiterais échanger avec vous..."
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#090c14",
                      border: "1px solid var(--border-color)",
                      borderRadius: "8px",
                      color: "#fff",
                      fontFamily: "inherit",
                      resize: "vertical"
                    }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: "center", width: "100%" }}>
                  <Send size={18} /> Envoyer le Message
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Footer */}
        <footer style={{ marginTop: "80px", paddingTop: "32px", borderTop: "1px solid var(--border-color)", textAlign: "center", color: "var(--text-dim)", fontSize: "0.9rem" }}>
          © {new Date().getFullYear()} Hassan ELOUAKHCHACHI — Site Portfolio conçu avec React & Next.js. Tous droits réservés.
        </footer>
      </div>
    </section>
  );
}
