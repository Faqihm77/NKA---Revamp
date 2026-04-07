import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat-var",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter-var",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nusa Karya Arindo — Leading Nickel Mining Company",
  description:
    "PT Nusa Karya Arindo is a subsidiary of PT ANTAM Tbk, committed to sustainable nickel mining and supporting Indonesia's EV battery ecosystem.",
  keywords: [
    "NKA",
    "Nusa Karya Arindo",
    "nickel mining",
    "ANTAM",
    "Indonesia mining",
    "EV battery",
    "sustainable mining",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
