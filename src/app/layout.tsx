import type { Metadata } from "next";
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";
import BackToTop from "@/components/BackToTop";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Arthur's Theme | European Fine Dining Since 1997",
  description:
    "Good food is one of the finest pleasures of life. Arthur's Theme — European Fine Dining Restaurant, established 1997. Pune & Goa, India.",
  keywords: [
    "Arthur's Theme",
    "restaurant",
    "fine dining",
    "European cuisine",
    "Pune",
    "Goa",
    "continental food",
  ],
  other: {
    "theme-color": "#F5F0E8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${ebGaramond.variable}`}>
      <body className="min-h-screen flex flex-col antialiased grain-overlay">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-maroon focus:text-cream focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to main content
        </a>
        <ScrollRevealProvider>
          <Navbar />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </ScrollRevealProvider>
      </body>
    </html>
  );
}
