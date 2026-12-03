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
  title: "Meridian AI — Strategic Artificial Intelligence Consultancy",
  description:
    "Partner konsultasi AI untuk merancang arsitektur kecerdasan buatan, sistem RAG enterprise, dan otomatisasi cerdas yang terukur serta aman.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${instrumentSerif.variable} dark`}>
      <body className="font-sans antialiased bg-[#09090b] text-zinc-100 selection:bg-teal-400/20 selection:text-teal-300">
        {children}
      </body>
    </html>
  );
}