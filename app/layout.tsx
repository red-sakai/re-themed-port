import type { Metadata } from "next";
import { Bebas_Neue, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const headlineFont = Bebas_Neue({
  variable: "--font-geist-sans",
  weight: "400",
  subsets: ["latin"],
});

const monoFont = Share_Tech_Mono({
  variable: "--font-geist-mono",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Resident Evil // Containment Protocol",
  description:
    "A Resident Evil themed incident portal tracking outbreak zones and survival directives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headlineFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
