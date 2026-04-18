import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Space_Grotesk,
  Inter,
  Bebas_Neue,
} from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { GrainOverlay } from "@/components/shared/GrainOverlay";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sub",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "OBI Construction Inc. — Building Excellence. Delivering Legacy.",
    template: "%s — OBI Construction Inc.",
  },
  description:
    "Premium general construction, concrete, and cement work across Alexandria, Arlington, Fairfax, Northern Virginia, and the DC Metro Area. Led by Shaun — your dedicated project lead from start to finish.",
  keywords: [
    "general contractor Alexandria VA",
    "concrete contractor Northern Virginia",
    "commercial construction DC Metro",
    "residential builder Arlington VA",
    "OBI Construction",
  ],
  openGraph: {
    title: "OBI Construction Inc.",
    description:
      "Premium construction services across Northern Virginia & the DC Metro Area.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${spaceGrotesk.variable} ${inter.variable} ${bebas.variable} bg-[var(--color-bg)] text-white antialiased`}
      >
        <LenisProvider>
          <GrainOverlay />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
