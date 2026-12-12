import { AiArtifactViewer } from "@/components/ui/ai-artifact-viewer";

const v1 = `<!doctype html><html><body style="font-family:system-ui;display:grid;place-items:center;height:100vh;margin:0;background:#fafafa"><h1>Hello</h1></body></html>`;
const v2 = `<!doctype html><html><body style="font-family:system-ui;display:grid;place-items:center;height:100vh;margin:0;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff"><div style="text-align:center"><h1 style="font-size:48px;margin:0">Hello, world</h1><button id="b" style="margin-top:16px;padding:10px 20px;border-radius:99px;border:0;font-size:16px;cursor:pointer">Clicked 0 times</button></div><script>let n=0;b.onclick=()=>{n++;b.textContent='Clicked '+n+' times'}</script></body></html>`;

export default function AiArtifactViewerDemo() {
  return <AiArtifactViewer className="max-w-2xl" title="Landing page" versions={[{ id: "v1", label: "v1", content: v1 }, { id: "v2", label: "v2", content: v2 }]} />;
}
