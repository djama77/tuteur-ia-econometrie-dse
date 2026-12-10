import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tuteur IA Économétrie DSE",
  description: "Plateforme intelligente d'apprentissage en économétrie et statistique appliquée — Master 1 et Master 2."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}