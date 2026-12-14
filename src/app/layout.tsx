import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "On Rocky Mount’s Terms",
  description:
    "A public scorecard for fair development in Rocky Mount, NC. A Garvey Labs campaign initiated and funded by Carolinas Gateway Partnership.",
  icons: {
    icon: "/ormt-favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${ibmPlexMono.variable} min-h-screen bg-parchment font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}