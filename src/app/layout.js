import { Inter, Fraunces, Space_Grotesk } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/* Fraunces — a warm, crafted serif. Carries the workshop voice. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Kept for technical labels, coordinates and spec numerals. */
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Maizen | Furniture, Metalwork & Interiors — Addis Ababa",
  description:
    "Maizen is an Ethiopian design, manufacturing and construction house. Custom furniture, wood works, metal fabrication and complete interior fit-outs — drawn, built and installed in-house.",
  keywords: [
    "furniture Addis Ababa",
    "wood works Ethiopia",
    "metal fabrication",
    "interior fit-out",
    "custom furniture",
    "Maizen",
  ],
  openGraph: {
    title: "Maizen | Furniture, Metalwork & Interiors",
    description:
      "Measured twice. Built once. Custom furniture, wood works, metal fabrication and interior fit-outs from our own workshop in Addis Ababa.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${fraunces.variable} ${spaceGrotesk.variable}`}
    >
      <body className="antialiased bg-ink-2 text-foreground">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
