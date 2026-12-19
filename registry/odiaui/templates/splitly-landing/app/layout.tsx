import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/splitly/splitly-motion";
import { SmoothScroll } from "@/components/splitly/splitly-smooth-scroll";
import { PageTransitionProvider } from "@/components/splitly/splitly-transition";

/* One typeface for the whole site. The width axis lets headlines run slightly condensed. */
const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Splitly: settle up with friends, trips and roommates",
  description:
    "Log who paid, see who owes and settle up in a tap. Made for flatmates, weekend trips, couples and every group in between.",
};

export const viewport: Viewport = {
  themeColor: "#ebebe6",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={instrument.variable}>
      <head>
        {/* without JavaScript nothing is hidden behind a mask or a curtain */}
        <noscript>
          <style>{`.rv-word{transform:none!important}.rv-clip{clip-path:none!important;transform:none!important}.curtain{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="splitly-surface">
        <SmoothScroll>
          <PageTransitionProvider brand="Splitly">
            <ScrollProgress />
            {children}
          </PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
