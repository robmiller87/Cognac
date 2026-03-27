import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Dorée | Cognac d'Exception depuis 1847",
  description: "Découvrez les cognacs d'exception de la Maison Dorée. Depuis 1847, nous perpétuons l'art de la distillation dans la Grande Champagne.",
  keywords: "cognac, maison dorée, grande champagne, XO, VSOP, spiritueux, luxe",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-[#FDF8F3]">
        {children}
      </body>
    </html>
  );
}
