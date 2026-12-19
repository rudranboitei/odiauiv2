const LANGUAGES = ["Node.js", "Python", "PHP", "Java", "Go", "Ruby", ".NET"];
const PLATFORMS = ["Shopify", "WooCommerce", "Tally", "Zoho Books", "WordPress", "Flutter", "React Native", "Zapier"];

function Chip({ name }: { name: string }) {
  return (
    <li className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.09] bg-white py-1.5 pl-1.5 pr-4 text-[15px] font-medium text-neutral-800 transition-colors hover:border-black/25">
      <span className="grid size-7 place-items-center rounded-full bg-[#eef3e2] font-display text-xs font-[350] text-[#27401f]">
        {name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
      </span>
      {name}
    </li>
  );
}

/** Language SDKs and platform plugins as plain chips. */
export function Integrations() {
  return (
    <div className="grid gap-8 sm:grid-cols-[9rem_1fr]">
      <p className="pt-2 text-sm font-medium text-neutral-500">SDKs</p>
      <ul className="flex flex-wrap gap-2.5">
        {LANGUAGES.map((n) => (
          <Chip key={n} name={n} />
        ))}
      </ul>
      <p className="pt-2 text-sm font-medium text-neutral-500">Platforms</p>
      <ul className="flex flex-wrap gap-2.5">
        {PLATFORMS.map((n) => (
          <Chip key={n} name={n} />
        ))}
      </ul>
    </div>
  );
}
