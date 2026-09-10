import type { Metadata } from "next";
import { Merriweather, Inter } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VidyaDhara | National Statistical Competency & Learning Ecosystem",
  description: "Official competency elevation, learning, and assessment ecosystem for India's official statistical workforce (MoSPI) under Mission Karmayogi. Better Data, Brighter Bharat.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

import { LanguageProvider } from "@/context/LanguageContext";
import { AccessibilityProvider } from "@/context/AccessibilityContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-font-size="normal" data-contrast="normal" className={`${merriweather.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F5F2EB] text-[#1A2233] font-sans antialiased selection:bg-[#FFF4EC] selection:text-[#D3540F]">
        <AccessibilityProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
