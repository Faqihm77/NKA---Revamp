import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "NKA — PT Nusa Karya Arindo | Nickel Mining Indonesia",
    template: "%s — NKA",
  },
  description:
    "PT Nusa Karya Arindo (NKA) is an Indonesian nickel mining company and subsidiary of PT ANTAM Tbk, operating 15,000+ hectares in Halmahera Timur with 2,000+ employees.",
  keywords: [
    "NKA", "Nusa Karya Arindo", "nickel mining", "Indonesia mining",
    "ANTAM subsidiary", "nickel ore", "Halmahera Timur", "sustainable mining",
  ],
  authors: [{ name: "PT Nusa Karya Arindo" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "PT Nusa Karya Arindo",
    title: "NKA — PT Nusa Karya Arindo | Nickel Mining Indonesia",
    description:
      "PT Nusa Karya Arindo (NKA) is an Indonesian nickel mining company and subsidiary of PT ANTAM Tbk, operating 15,000+ hectares in Halmahera Timur.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NKA — PT Nusa Karya Arindo",
    description:
      "Indonesian nickel mining company. Subsidiary of PT ANTAM Tbk. 15,000+ hectares, 2,000+ employees.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: baseUrl,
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
      className={`${montserrat.variable} ${inter.variable} antialiased`}
    >
      <body className="bg-white text-text">
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
