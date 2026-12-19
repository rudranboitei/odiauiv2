import { Sidebar } from "@/components/site/sidebar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh max-w-[1220px] px-4 sm:px-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 lg:px-8">
      <Sidebar />
      <main className="min-w-0 w-full max-w-[860px] pb-16 pt-4 sm:pt-6 lg:py-10">
        {children}
      </main>
    </div>
  );
}
