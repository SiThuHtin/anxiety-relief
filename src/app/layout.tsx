import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anxiety Relief — Calm Your Mind",
  description:
    "Discover evidence-based anxiety relief techniques including breathing exercises, grounding, meditation, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="text-center text-muted text-sm py-6">
          Take a breath. You are safe here.
        </footer>
      </body>
    </html>
  );
}
