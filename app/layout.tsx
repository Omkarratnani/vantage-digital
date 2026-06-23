import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vantage Digital — IT Solutions by ComputerBaazi",
  description: "Custom websites, POS systems, and SaaS products for Indian businesses. MSME registered. Fixed pricing, zero surprises.",
  keywords: "web development India, custom POS, SaaS development, business website Chennai",
};

import { ThemeProvider } from "./components/ThemeProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
