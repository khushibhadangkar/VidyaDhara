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
  title: "VidyaDhara | National Statistical Competency & Learning Ecosystem",
  description: "Official competency elevation, learning, and assessment ecosystem for India's official statistical workforce (MoSPI) under Mission Karmayogi. Better Data, Brighter Bharat.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F5F2EB] text-[#1A2233] font-sans antialiased selection:bg-[#FFF4EC] selection:text-[#D3540F]">
        {children}
      </body>
    </html>
  );
}
