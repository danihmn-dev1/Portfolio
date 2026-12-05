import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daniel Ezéchiel Hounmenou - Portfolio",
  description: "Portfolio / CV de HOUNMENOU Daniel Ezéchiel - Étudiant en Sociologie-Anthropologie à Cotonou, Hlacomey, Bénin.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
