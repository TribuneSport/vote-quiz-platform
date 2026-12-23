import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CODE & PLAY — Vote. Quiz. Play.",
    template: "%s | CODE & PLAY",
  },
  description:
    "La plateforme pour créer des votes, quiz, jeux et animations entre amis ou pour vos événements professionnels.",
  applicationName: "CODE & PLAY",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "CODE & PLAY",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10152b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
