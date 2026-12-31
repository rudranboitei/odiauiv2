import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Footer, Header, Interactions, Symbols } from "@/components/ganesh-glass-house";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const DESCRIPTION = "Glass and building materials store on 240 Market Street, Oakridge. Open every day 9 AM to 8 PM.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Ganesh Glass House | Glass & Building Materials in Oakridge", template: "%s | Ganesh Glass House" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ganesh Glass House",
    locale: "en_US",
    title: "Ganesh Glass House | Glass & Building Materials in Oakridge",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganesh Glass House | Glass & Building Materials in Oakridge",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#b4dcfd" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Ganesh Glass House",
  telephone: "+15550192834",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Market Street",
    addressLocality: "Oakridge",
    addressRegion: "NY",
    postalCode: "10001",
    addressCountry: "US",
  },
  openingHours: "Mo-Su 09:00-20:00",
  sameAs: ["https://www.instagram.com/glasshousedemo"],
};

// Marks the page as "JS is running" before first paint so scroll-reveal elements start hidden (skipped for reduced motion).
const jsFlag = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("js")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} [--pad:20px] scroll-smooth scroll-pt-[90px] overflow-x-clip min-[900px]:[--pad:48px] motion-reduce:scroll-auto group/html`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="gh-surface bg-gh-page text-gh-ink font-normal text-[17px] leading-[1.5] font-gh-sans tracking-[-.02em] antialiased overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Symbols />
        <Header />
        {children}
        <Footer />
        <Interactions />
      </body>
    </html>
  );
}
