import type { Metadata } from "next";
import { Bricolage_Grotesque, Grenze_Gotisch, Inter, Pirata_One } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

// Self-hosted at build time: no request to Google, no render-blocking stylesheet, and the files
// are preloaded. Only the weights the site uses.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-bricolage", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const grenze = Grenze_Gotisch({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-grenze", display: "swap" });
const pirata = Pirata_One({ subsets: ["latin"], weight: "400", variable: "--font-pirata", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://frankponce.dev"),
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description: profile.headline,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.headline,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} ${grenze.variable} ${pirata.variable}`}>
      <head>
        {/* the hero portrait is the largest thing on first paint */}
        <link rel="preload" as="image" href={profile.heroPortrait} fetchPriority="high" />
      </head>
      <body>
        {/* data-pf-theme switches the whole color palette (see globals.css) */}
        <main
          className="bg-pf-canvas font-pf-body text-pf-text relative flex min-h-screen flex-col"
          data-pf-theme="noir"
          style={{ "--pf-nav-height": "77px" } as React.CSSProperties}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
