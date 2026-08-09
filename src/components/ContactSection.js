"use client";

import React, { useState } from "react";
import { personalInfo } from "../data/projectsData";
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, FileText, Loader2 } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/hassanel384@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `Nouveau message Portfolio de ${formData.name}`,
          Nom: formData.name,
          Email: formData.email,
          Message: formData.message,
          _captcha: "false"
        })
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        // Fallback mailto
        window.location.href = `mailto:hassanel384@gmail.com?subject=${encodeURIComponent("Message Portfolio de " + formData.name)}&body=${encodeURIComponent(formData.message + "\n\nEmail: " + formData.email)}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback mailto sur erreur reseau
      window.location.href = `mailto:hassanel384@gmail.com?subject=${encodeURIComponent("Message Portfolio de " + formData.name)}&body=${encodeURIComponent(formData.message + "\n\nEmail: " + formData.email)}`;
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" style={{ padding: "90px 0", background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
      <div className="container">
        <div className="section-header">
          <h2>Contactez-moi</h2>
          <p>Envoyez-moi un message direct sur mon adresse <strong>hassanel384@gmail.com</strong> ou retrouvez mes coordonnées ci-dessous</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
          
          {/* Info Card */}
          <div className="glass-card" style={{ padding: "36px" }}>
            <h3 style={{ fontSize: "1.4rem", marginBottom: "24px", color: "#0f172a" }}>Coordonnées Directes</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Mail size={22} style={{ color: "#2563eb" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "#64748b" }}>Email</p>
                  <a href={`mailto:${personalInfo.email}`} style={{ color: "#0f172a", textDecoration: "none", fontWeight: "600" }}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#ecfdf5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Phone size={22} style={{ color: "#059669" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "#64748b" }}>Téléphone</p>
                  <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`} style={{ color: "#0f172a", textDecoration: "none", fontWeight: "600" }}>
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MapPin size={22} style={{ color: "#d97706" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "#64748b" }}>Localisation</p>
                  <p style={{ color: "#0f172a", fontWeight: "600" }}>{personalInfo.location}</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#f3e8ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Linkedin size={22} style={{ color: "#7c3aed" }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "#64748b" }}>LinkedIn</p>
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", textDecoration: "none", fontWeight: "600" }}>
                    Profil LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #e2e8f0" }}>
              <a href={personalInfo.cvPath} download className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                <FileText size={18} /> Télécharger mon CV au format PDF
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card" style={{ padding: "36px" }}>
            <h3 style={{ fontSize: "1.4rem", marginBottom: "24px", color: "#0f172a" }}>Envoyer un Message</h3>

            {submitted ? (
              <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", padding: "24px", borderRadius: "12px", textAlign: "center" }}>
                <CheckCircle2 size={48} style={{ color: "#059669", margin: "0 auto 16px auto" }} />
                <h4 style={{ fontSize: "1.2rem", marginBottom: "8px", color: "#065f46" }}>Message transmis avec succès !</h4>
                <p style={{ color: "#047857" }}>Votre message a été envoyé vers <strong>hassanel384@gmail.com</strong>. Je vous répondrai dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", color: "#475569", marginBottom: "8px", fontWeight: "500" }}>Nom & Prénom / Entreprise</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Jean Dupont"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#ffffff",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      color: "#0f172a",
                      fontFamily: "inherit"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", color: "#475569", marginBottom: "8px", fontWeight: "500" }}>Votre Adresse Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nom@entreprise.com"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#ffffff",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      color: "#0f172a",
                      fontFamily: "inherit"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", color: "#475569", marginBottom: "8px", fontWeight: "500" }}>Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Bonjour Hassan, j'ai révisé votre portfolio et souhaiterais échanger avec vous..."
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#ffffff",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      color: "#0f172a",
                      fontFamily: "inherit",
                      resize: "vertical"
                    }}
                  />
                </div>

                <button type="submit" disabled={submitting} className="btn-primary" style={{ justifyContent: "center", width: "100%", opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Envoyer sur hassanel384@gmail.com
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Footer */}
        <footer style={{ marginTop: "80px", paddingTop: "32px", borderTop: "1px solid #e2e8f0", textAlign: "center", color: "#64748b", fontSize: "0.95rem", fontWeight: "500" }}>
          Portfolio Hassan Elouakhchachi. Tous droits réservés.
        </footer>
      </div>
    </section>
  );
}
