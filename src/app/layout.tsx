import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StoxOne Academy · Fundamental Stock Finder (NSE & BSE)",
  description:
    "Interactive course on Indian stock market fundamental analysis: financial statements, ratios, Screener.in queries, governance red flags, valuation & portfolio building.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
