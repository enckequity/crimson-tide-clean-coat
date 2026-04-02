import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Crimson Tide Clean & Coat | Painting & Pressure Washing in Galax, VA",
  description:
    "Professional painting and pressure washing for homes and businesses in Galax, VA and surrounding areas. Free estimates. Call (336) 648-7996.",
  keywords: [
    "painting contractor Galax VA",
    "pressure washing Galax VA",
    "house painting Carroll County",
    "exterior painting Southwest Virginia",
    "pressure washing service near me",
    "deck staining Galax",
    "commercial painting Wytheville VA",
  ],
  openGraph: {
    title:
      "Crimson Tide Clean & Coat | Painting & Pressure Washing in Galax, VA",
    description:
      "Professional painting and pressure washing for homes and businesses in Galax, VA. Free on-site estimates.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
