import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Venora — Kasir & booking untuk venue olahraga",
  description:
    "Jadwal lapangan, booking online, kasir, dan tutup shift dalam satu aplikasi. Untuk venue padel, futsal, badminton, dan mini soccer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} ${jetbrains.variable}`}>
        {children}
      </body>
    </html>
  );
}
