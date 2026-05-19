import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Viviana Ortiz | Nutricionista Dietista Senior",
  description: "Profesional en Nutrición y Dietética con amplia trayectoria en salud pública, primera infancia y atención remota. Contacta para asesorías y consultas.",
  keywords: ["nutricionista", "dietista", "salud pública", "primera infancia", "atención remota", "Viviana Ortiz", "nutricionista profesional"],
  authors: [{ name: "Viviana Ortiz" }],
  openGraph: {
    title: "Viviana Ortiz | Nutricionista Dietista Senior",
    description: "Profesional en Nutrición y Dietética con amplia trayectoria en salud pública, primera infancia y atención remota.",
    url: "https://vivianaortiz.com", // Placeholder URL
    siteName: "Viviana Ortiz",
    images: [
      {
        url: "https://vivianaortiz.com/og_nutrition.png",
        width: 1024,
        height: 1024,
        alt: "Viviana Ortiz - Nutricionista",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Viviana Ortiz | Nutricionista Dietista Senior",
    description: "Profesional en Nutrición y Dietética con amplia trayectoria en salud pública, primera infancia y atención remota.",
    images: ["https://vivianaortiz.com/og_nutrition.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
