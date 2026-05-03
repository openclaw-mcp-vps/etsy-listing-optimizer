import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Listing Optimizer – Rank Higher & Sell More",
  description: "Analyze top-performing Etsy listings to get AI-powered title, tag, and pricing recommendations that boost your shop's visibility."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="645777b9-509e-4dfa-ac1e-c4ba4a42a34f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
