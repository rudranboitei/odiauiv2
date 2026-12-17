import "./globals.css";
import { Figtree } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Sidebar } from "@/components/sidebar";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
export const metadata = { title: "odiaui", description: "Copy-paste React components by @rudranboitei" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${figtree.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="lg:grid lg:grid-cols-[1fr_600px_1fr]">
            <Sidebar />
            <main className="mx-auto min-h-dvh w-full min-w-0 max-w-[600px] border-x border-line text-sm">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
