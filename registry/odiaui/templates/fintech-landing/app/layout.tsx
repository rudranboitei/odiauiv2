import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { PageTransitionProvider } from "@/components/motion/page-transition";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteHeader } from "@/components/hero-fintech";
import { Footer } from "@/components/fintech/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Dunepay: run your business calmly", template: "%s · Dunepay" },
  description: "Invoices, payroll, cards and instant payouts from one secure app.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="fintech-surface min-h-dvh bg-white text-[#666]">
        <SmoothScroll>
          <PageTransitionProvider>
            <SiteHeader />
            <main>{children}</main>
            <Footer />
          </PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
