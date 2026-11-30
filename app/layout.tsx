import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maa Seeta Ki Khoj — International Casting Campaign",
  description:
    "Ramayan Research Council and Shri Satyaa Sai Films present Maa Seeta Ki Khoj — an international search for the actress who will portray Maa Seeta in an upcoming web series.",
  keywords: [
    "Maa Seeta",
    "Maa Seeta Ki Khoj",
    "Maa Seeta Talent Hunt",
    "Ramayan Research Council",
    "Shri Satyaa Sai Films",
    "International Casting",
    "Web Series Audition",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${notoDevanagari.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-burgundy-deep text-ivory">
        {children}
      </body>
    </html>
  );
}
