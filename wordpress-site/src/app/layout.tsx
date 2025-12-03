import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const primary = Source_Sans_3({
  variable: "--font-primary",
  subsets: ["latin"],
  display: "swap",
});

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AuroraPress | WordPress-inspired Digital Publishing",
    template: "%s | AuroraPress",
  },
  description:
    "AuroraPress is a WordPress-inspired theme for modern creators. Launch landing pages, publish articles, and convert readers with a polished editorial experience.",
  openGraph: {
    title: "AuroraPress | WordPress-inspired Digital Publishing",
    description:
      "A refined editorial experience modeled after signature WordPress themes, now built with Next.js.",
    url: "https://agentic-d9fa56a5.vercel.app",
    siteName: "AuroraPress",
    images: [
      {
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        width: 1200,
        height: 630,
        alt: "AuroraPress Editorial Interface",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://agentic-d9fa56a5.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${primary.variable} ${serif.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
