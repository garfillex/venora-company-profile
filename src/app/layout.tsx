import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Venora — Kasir & booking untuk venue olahraga",
  description:
    "Jadwal, booking online, kasir, dan tutup shift dalam satu aplikasi. Untuk semua venue olahraga: padel, futsal, badminton, billiard, dan lainnya.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${figtree.variable} ${plexMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
