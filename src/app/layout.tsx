import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mimar & Co. | Architecture-Driven Interiors in Bengaluru",
  description:
    "Mimar & Co. — Bengaluru's boutique interior architecture & turnkey execution studio. 9+ years of expertise. Book a site visit & line-itemed BOQ.",
  alternates: {
    canonical: "https://www.mimarandco.in/",
  },
  openGraph: {
    title: "Mimar & Co. | Architecture-Driven Interiors in Bengaluru",
    description:
      "Modern · Functional · Refined. Named designer, named project manager, documented BOQ in 5 working days.",
    url: "https://www.mimarandco.in/",
    siteName: "Mimar & Co.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#f8f6f2] pb-[74px] font-sans text-[#141413] md:pb-0">
        {children}
      </body>
    </html>
  );
}
