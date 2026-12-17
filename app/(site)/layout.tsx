import { Sidebar } from "@/components/site/sidebar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[1fr_600px_1fr]">
      <Sidebar />
      <main className="relative z-0 isolate mx-auto min-h-dvh w-full min-w-0 max-w-[600px] border-x border-line text-sm">
        {children}
      </main>
    </div>
  );
}
