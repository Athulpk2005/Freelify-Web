import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Freelify — Ad-Free Patcher & Versions Archive for Spotify Windows",
  description:
    "Modern Windows patcher for the official Spotify desktop client. Blocks audio, video, and banner ads, unlocks themes, and hosts an archive of Spotify desktop builds.",
  icons: {
    icon: "/assets/logo-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#050807] text-[#f3f7f4] antialiased selection:bg-[#00ff66]/30 selection:text-[#00ff66]"
      >
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-grid-pattern absolute inset-0 opacity-60" />
          <div className="absolute -top-40 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#00ff66]/10 blur-[140px]" />
          <div className="absolute bottom-0 right-0 h-[360px] w-[480px] rounded-full bg-[#1db954]/10 blur-[140px]" />
        </div>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
