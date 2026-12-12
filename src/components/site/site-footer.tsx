import { Section } from "@/components/layout/section";

const cols = [
  { title: "Explore", links: [["Components", "/ui"], ["Blocks", "/blocks"], ["Icons", "https://icons.odiaui.xyz"], ["Templates", "/templates"]] },
  { title: "Frameworks", links: [["React", "/ui"], ["Vue (soon)", "#"], ["Svelte (soon)", "#"], ["Solid (soon)", "#"]] },
  { title: "Collections", links: [["Interactive", "/ui#interactive"], ["Forms", "/ui#forms"], ["AI", "/ui#ai"], ["Developer", "/ui#developer"], ["E-commerce", "/ui#e-commerce"]] },
  { title: "AI and MCP", links: [["MCP Server", "/mcp"], ["llms.txt", "/llms.txt"]] },
  { title: "Company", links: [["License", "/license"], ["Contact Us", "/contact"]] },
];

export function SiteFooter() {
  return (
    <Section last className="bg-muted/30 px-6 py-12">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold">{c.title}</h3>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {c.links.map(([l, h]) => <li key={l}><a href={h} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-12 font-mono text-xs text-muted-foreground">© {new Date().getFullYear()} odiaui. Built on Base UI and the shadcn registry protocol.</p>
    </Section>
  );
}
