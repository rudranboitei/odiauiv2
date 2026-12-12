import { ChatMarkdown } from "@/components/ui/chat-markdown";

const F = "`".repeat(3);
const SAMPLE = `### A small debounce hook\n\nWaits for the value to **settle** before it updates. See the [React docs](https://react.dev) for \`useEffect\`.\n\n${F}ts\nexport function useDebounced<T>(value: T, delay = 300) {\n  const [v, setV] = useState(value)\n  useEffect(() => {\n    const id = setTimeout(() => setV(value), delay)\n    return () => clearTimeout(id)\n  }, [value, delay])\n  return v\n}\n${F}\n\n- The cleanup cancels the pending timer.\n- Keep \`delay\` stable.\n\n> Pair it with an effect that fetches on the debounced value.`;

export default function ChatMarkdownDemo() {
  return <ChatMarkdown source={SAMPLE} className="w-full max-w-xl" />;
}
