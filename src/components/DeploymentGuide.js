"use client";

import React from "react";
import { UploadCloud, Github, Globe, CheckCircle2, ArrowRight, ShieldCheck, Zap } from "lucide-react";

export default function DeploymentGuide() {
  return (
    <section id="deployment" style={{ padding: "90px 0", background: "rgba(0,0,0,0.25)" }}>
      <div className="container">
        <div className="section-header">
          <div className="tag" style={{ marginBottom: "16px" }}>
            <UploadCloud size={14} /> Guide Pratique de Mise en Ligne
          </div>
          <h2>Déploiement Public (GitHub + Vercel)</h2>
          <p>
            Voici la méthode pas à pas gratuite pour publier votre site portfolio sur internet et partager votre lien aux recruteurs.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
          
          {/* Step 1 */}
          <div className="glass-card" style={{ padding: "28px", position: "relative" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(212, 175, 55, 0.2)",
              color: "var(--accent-gold)",
              fontWeight: "800",
              marginBottom: "16px"
            }}>
              1
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Github size={20} /> Publication sur GitHub
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>
              1. Créez un compte gratuit sur <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-gold)" }}>GitHub.com</a>.<br />
              2. Téléchargez ou ouvrez votre projet dans votre terminal et tapez :
            </p>
            <div className="code-block" style={{ fontSize: "0.8rem", padding: "10px", marginTop: "12px" }}>
              git init<br />
              git add .<br />
              git commit -m "Initial commit Portfolio Hassan"<br />
              git remote add origin https://github.com/votre-username/portfolio-hassan.git<br />
              git push -u origin main
            </div>
          </div>

          {/* Step 2 */}
          <div className="glass-card" style={{ padding: "28px", position: "relative" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(16, 185, 129, 0.2)",
              color: "var(--accent-emerald)",
              fontWeight: "800",
              marginBottom: "16px"
            }}>
              2
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Globe size={20} /> Connexion à Vercel
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>
              1. Créez un compte gratuit sur <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-emerald)" }}>Vercel.com</a> (Vercel est la plateforme officielle créée par les inventeurs de Next.js).<br />
              2. Connectez-vous avec votre compte GitHub.<br />
              3. Cliquez sur <strong>"Add New"</strong> &gt; <strong>"Project"</strong>.
            </p>
          </div>

          {/* Step 3 */}
          <div className="glass-card" style={{ padding: "28px", position: "relative" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(59, 130, 246, 0.2)",
              color: "var(--accent-blue)",
              fontWeight: "800",
              marginBottom: "16px"
            }}>
              3
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Zap size={20} /> Importation & Déploiement en 1 Clic
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>
              1. Sélectionnez votre dépôt GitHub <code>portfolio-hassan</code>.<br />
              2. Vercel détecte automatiquement Next.js !<br />
              3. Cliquez sur <strong>"Deploy"</strong>. En 60 secondes, votre site est en ligne avec un certificat HTTPS sécurisé (SSL gratuit).
            </p>
          </div>

        </div>

        {/* Deployment Summary Box */}
        <div className="glass-card" style={{ padding: "32px", border: "1px solid var(--border-glow)", background: "rgba(212, 175, 55, 0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <ShieldCheck size={28} style={{ color: "var(--accent-gold)" }} />
            <h3 style={{ fontSize: "1.3rem" }}>Résultat Final pour le Recruteur</h3>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: "1.7" }}>
            Vous obtiendrez un lien public sécurisé du type :<br />
            <strong style={{ color: "var(--accent-gold-light)", fontSize: "1.1rem" }}>https://hassan-elouakhchachi.vercel.app</strong><br />
            Vous pourrez coller ce lien directement sur votre CV PDF, votre profil LinkedIn et l'envoyer par e-mail aux recruteurs. Chaque fois que vous ferez une mise à jour sur GitHub, Vercel mettra à jour votre site automatiquement !
          </p>
        </div>

      </div>
    </section>
  );
}
