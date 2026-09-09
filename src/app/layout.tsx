import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: ["400"],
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
  title: "StatSaarthi | National Statistical Workforce Competency Platform",
  description: "AI-powered competency and learning platform for India's official statistical workforce (MoSPI). Understand capability. Build capability. Measure impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F8F9FB] text-[#1A2233] font-sans antialiased selection:bg-[#FFF4EC] selection:text-[#D3540F]">
        {children}
      </body>
    </html>
  );
}
