import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css";

export const metadata: Metadata = {
  title: "Akshita Travels - Book Your Perfect Trip",
  description: "Book one-way trips, round trips, rentals, and travel packages with Akshita Travels",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563eb',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <SpeedInsights/>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}