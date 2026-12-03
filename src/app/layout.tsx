import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meridian AI — Strategic AI Consultancy & Engineering",
  description:
    "Konsultasi strategi kecerdasan buatan, sistem RAG enterprise, dan otomatisasi proses cerdas dengan pendekatan arsitektural yang terukur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${instrumentSerif.variable} dark`}>
      <body className="font-sans antialiased bg-[#09090b] text-zinc-100">
        {children}
      </body>
    </html>
  );
}