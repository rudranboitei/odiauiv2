import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import { site } from "@/lib/config";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: "Preview",
  robots: { index: false, follow: false },
};

/** Bare layout for isolated component previews: no site chrome. */
export default function ViewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-dvh">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>{children}</ThemeProvider>
      </body>
    </html>
  );
}
