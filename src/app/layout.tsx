import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eurotech Solutions | Technology that moves you forward",
  description:
    "AI-powered technology, intelligent automation and world-class quality engineering from Eurotech Solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
