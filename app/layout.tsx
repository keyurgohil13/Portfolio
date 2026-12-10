import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { Providers } from "@/components/ui/Providers";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    siteName: site.name,
    images: ["/logo/logo-full.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/logo/logo-full.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:bg-accent focus:px-4 focus:py-2 focus:text-black">
          Skip to content
        </a>
        <div className="bg-grid" aria-hidden="true" />
        <div className="bg-stroke" aria-hidden="true" />
        <Providers>
          <ScrollProgress />
          <CursorGlow />
          {children}
        </Providers>
      </body>
    </html>
  );
}
