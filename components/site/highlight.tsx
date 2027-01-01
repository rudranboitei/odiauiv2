const TOKEN = /("[^"]*"|'[^']*'|https?:\/\/\S+)|\b(import|from|export|function|return|const)\b|\b(npx|pnpm|bunx|shadcn@latest|add)\b|(<\/?[A-Za-z][\w.]*|\/?>)/g;
const COLORS = ["text-emerald-700 dark:text-emerald-300", "text-rose-600 dark:text-rose-300", "text-violet-700 dark:text-violet-300", "text-sky-700 dark:text-sky-300"];

export function highlight(code: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    out.push(code.slice(last, m.index));
    const color = COLORS[m.slice(1).findIndex(Boolean)];
    out.push(<span key={m.index} className={color}>{m[0]}</span>);
    last = (m.index ?? 0) + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}
