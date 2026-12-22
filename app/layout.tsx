import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joseph Chimezie — Senior Product Designer",
  description:
    "Senior Product Designer with 5+ years delivering conversion-focused digital products across fintech, insurtech, logistics, and SaaS. Based in the United Kingdom.",
  keywords: [
    "Product Designer",
    "UX Designer",
    "Fintech Design",
    "Figma",
    "Design Systems",
    "United Kingdom",
  ],
  openGraph: {
    title: "Joseph Chimezie — Senior Product Designer",
    description:
      "Designing products that convert. 5+ years across fintech, insurtech, and SaaS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
