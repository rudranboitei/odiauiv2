import type { Viewport } from "next";
import "./globals.css";
import { Figtree } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ThemeColorSync } from "@/components/theme-color-sync";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
export const metadata = { title: "odiaui", description: "Copy-paste React components by @rudranboitei" };
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${figtree.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ThemeColorSync />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
