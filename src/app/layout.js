import "./globals.css";

export const metadata = {
  title: "Hassan ELOUAKHCHACHI | Portfolio Responsable Marketing Digital & Webmaster",
  description: "Portfolio professionnel de Hassan ELOUAKHCHACHI. Découvrez mes réalisations E-commerce (Talya Jewelry), Marketing Digital 360° (Claritas), UI/UX et SEO.",
  keywords: ["Hassan ELOUAKHCHACHI", "Portfolio", "Marketing Digital", "Talya Jewelry", "Claritas", "WordPress", "WooCommerce", "SEO", "React", "Next.js", "Casablanca"],
  authors: [{ name: "Hassan ELOUAKHCHACHI" }],
  openGraph: {
    title: "Hassan ELOUAKHCHACHI | Portfolio Responsable Marketing Digital",
    description: "Découvrez les réalisations Talya Jewelry et Claritas ainsi que mon parcours professionnel.",
    url: "https://hassan-elouakhchachi.vercel.app",
    siteName: "Hassan ELOUAKHCHACHI Portfolio",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}
