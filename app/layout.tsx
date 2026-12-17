import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import MobileNavigation from "./components/mobile-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Foisal Ahmmed Shagor | Software Engineer",
    template: "%s | Foisal Ahmmed Shagor",
  },
  description: "Software engineer in Dhaka building full-stack web, mobile, and desktop applications.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body>
        {children}
        <MobileNavigation />
      </body>
    </html>
  );
}
