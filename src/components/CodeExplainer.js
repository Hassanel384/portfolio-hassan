"use client";

import React, { useState } from "react";
import { BookOpen, Code2, Layers, Cpu, Compass, CheckCircle } from "lucide-react";

export default function CodeExplainer() {
  const [activeTab, setActiveTab] = useState("jsx");

  return (
    <section id="react-code" style={{ padding: "90px 0" }}>
      <div className="container">
        <div className="section-header">
          <div className="tag tag-emerald" style={{ marginBottom: "16px" }}>
            <BookOpen size={14} /> Spécial Apprentissage & Recruteurs
          </div>
          <h2>Exploration du Code & Concepts React / Next.js</h2>
          <p>
            Vous avez de bonnes bases en JavaScript ? Voici l'explication simple des fonctions et concepts fondamentaux créés dans ce site portfolio.
          </p>
        </div>

        <div className="glass-card" style={{ padding: "36px" }}>
          
          {/* Tabs header */}
          <div className="code-tab-list">
            <button
              className={`code-tab-btn ${activeTab === "jsx" ? "active" : ""}`}
              onClick={() => setActiveTab("jsx")}
            >
              1. Composants & JSX
            </button>
            <button
              className={`code-tab-btn ${activeTab === "state" ? "active" : ""}`}
              onClick={() => setActiveTab("state")}
            >
              2. Le Hook `useState`
            </button>
            <button
              className={`code-tab-btn ${activeTab === "effect" ? "active" : ""}`}
              onClick={() => setActiveTab("effect")}
            >
              3. Le Hook `useEffect`
            </button>
            <button
              className={`code-tab-btn ${activeTab === "props" ? "active" : ""}`}
              onClick={() => setActiveTab("props")}
            >
              4. Les Props (Paramètres)
            </button>
            <button
              className={`code-tab-btn ${activeTab === "next" ? "active" : ""}`}
              onClick={() => setActiveTab("next")}
            >
              5. Architecture Next.js
            </button>
          </div>

          {/* Content Tab 1: JSX */}
          {activeTab === "jsx" && (
            <div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "16px", color: "var(--accent-gold-light)" }}>
                1. Composants & Syntaxe JSX (JavaScript + HTML)
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "20px", lineHeight: "1.7" }}>
                En JavaScript classique, vous créez des éléments avec <code>document.createElement()</code> ou innerHTML. En React, on écrit des <strong>Composants</strong> qui sont des fonctions JS renvoyant du <strong>JSX</strong> (du HTML enrichi directement dans le fichier JS).
              </p>

              <div className="code-block">
                {`// Exemple de Composant React créé dans le portfolio (src/components/Navbar.js)
export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>Hassan <span>ELOUAKHCHACHI</span></h1>
      <a href="#projects">Mes Projets</a>
    </nav>
  );
}`}
              </div>

              <div style={{ marginTop: "20px", background: "rgba(212, 175, 55, 0.08)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(212, 175, 55, 0.2)" }}>
                <strong>Ce qu'il faut retenir :</strong> Chaque fichier composant est une brique réutilisable. Au lieu de `class="..."`, en JSX on écrit `className="..."` car `class` est un mot réservé en JS !
              </div>
            </div>
          )}

          {/* Content Tab 2: useState */}
          {activeTab === "state" && (
            <div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "16px", color: "var(--accent-gold-light)" }}>
                2. Le Hook `useState` (La Mémoire Réactive du composant)
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "20px", lineHeight: "1.7" }}>
                En JS classique, pour changer un texte ou afficher une modale au clic, on manipule le DOM à la main (ex: `element.style.display = 'block'`). En React, on met à jour la "mémoire" (l'État) et React met à jour la page automatiquement !
              </p>

              <div className="code-block">
                {`// Exemple utilisé dans MediaModal.js et ProjectShowcase.js
import React, { useState } from "react";

// 1. Déclaration de l'état (isModalOpen = false par défaut)
const [isModalOpen, setIsModalOpen] = useState(false);

// 2. Fonction appelée lors du clic sur une image
const handleOpenModal = () => {
  setIsModalOpen(true); // React détecte le changement et ré-affiche le composant !
};`}
              </div>

              <div style={{ marginTop: "20px", background: "rgba(16, 185, 129, 0.08)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
                <strong>Ce qu'il faut retenir :</strong> `useState` renvoie toujours un tableau de 2 éléments : <code>[valeurActuelle, fonctionPourModifierLaValeur]</code>.
              </div>
            </div>
          )}

          {/* Content Tab 3: useEffect */}
          {activeTab === "effect" && (
            <div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "16px", color: "var(--accent-gold-light)" }}>
                3. Le Hook `useEffect` (Gestion des Événements & Effets)
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "20px", lineHeight: "1.7" }}>
                `useEffect` permet d'exécuter du code JS au moment où le composant apparaît à l'écran ou quand une variable change. Dans notre site, on l'utilise pour détecter l'appui sur la touche <strong>Échap (Escape)</strong> afin de fermer la visionneuse d'image/vidéo.
              </p>

              <div className="code-block">
                {`// Code créé dans src/components/MediaModal.js
useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose(); // Fermer la boîte de dialogue si l'utilisateur presse Échap
  };

  if (isOpen) {
    window.addEventListener("keydown", handleKeyDown); // Écoute l'événement clavier
  }

  return () => {
    window.removeEventListener("keydown", handleKeyDown); // Nettoyage lors de la fermeture
  };
}, [isOpen]);`}
              </div>

              <div style={{ marginTop: "20px", background: "rgba(59, 130, 246, 0.08)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(59, 130, 246, 0.2)" }}>
                <strong>Ce qu'il faut retenir :</strong> `useEffect` est idéal pour les requêtes API (fetch), les écouteurs d'événements globaux et le nettoyage de la mémoire.
              </div>
            </div>
          )}

          {/* Content Tab 4: Props */}
          {activeTab === "props" && (
            <div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "16px", color: "var(--accent-gold-light)" }}>
                4. Les Props (Passage d'informations entre composants)
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "20px", lineHeight: "1.7" }}>
                Les "Props" sont les arguments que l'on passe à un composant React, tout comme les arguments d'une fonction JavaScript classique.
              </p>

              <div className="code-block">
                {`// 1. Le Composant Enfant reçoit les props en paramètre (MediaModal.js)
function MediaModal({ isOpen, onClose, mediaItem }) {
  if (!isOpen) return null;
  return <div className="modal"><h1>{mediaItem.title}</h1></div>;
}

// 2. Le Composant Parent utilise le composant et transmet les valeurs
<MediaModal 
  isOpen={isModalOpen} 
  onClose={() => setIsModalOpen(false)} 
  mediaItem={selectedMedia} 
/>`}
              </div>
            </div>
          )}

          {/* Content Tab 5: Next.js */}
          {activeTab === "next" && (
            <div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "16px", color: "var(--accent-gold-light)" }}>
                5. Architecture de Routage Next.js (App Router)
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "20px", lineHeight: "1.7" }}>
                Contrairement à React standard qui nécessite l'installation de React Router, Next.js s'occupe de la structure et du rendu automatique via le dossier <code>src/app</code> :
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", marginBottom: "20px" }}>
                <div style={{ background: "#0b0e14", padding: "16px", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                  <h4 style={{ color: "var(--accent-gold)" }}>src/app/layout.js</h4>
                  <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    Fichier racine définissant le HTML global, les balises de référencement SEO (`metadata`), la Navbar et le Footer.
                  </p>
                </div>

                <div style={{ background: "#0b0e14", padding: "16px", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                  <h4 style={{ color: "var(--accent-emerald)" }}>src/app/page.js</h4>
                  <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    La page d'accueil principale du site (accessible sur <code>/</code>).
                  </p>
                </div>

                <div style={{ background: "#0b0e14", padding: "16px", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                  <h4 style={{ color: "var(--accent-blue)" }}>"use client"</h4>
                  <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    Indique à Next.js que le composant s'exécute côté navigateur pour gérer les interactions utilisateur (clics, modales, hooks).
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
