import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import pro from "@/registry/generated/pro.json";

// Free items are static files in public/r. Anything not there lands here: Pro items, which need a license key.
export const dynamic = "force-dynamic";

const bundle = pro as Record<string, unknown>;

function validKey(header: string | null) {
  const token = header?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  if (!token) return false;
  const keys = (process.env.ODIAUI_LICENSE_KEYS ?? "").split(",").map((k) => k.trim()).filter(Boolean);
  const a = Buffer.from(token);
  return keys.some((k) => { const b = Buffer.from(k); return a.length === b.length && timingSafeEqual(a, b); });
}

export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name: raw } = await params;
  const name = raw.replace(/\.json$/, "");
  if (!Object.hasOwn(bundle, name)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!validKey(req.headers.get("authorization"))) {
    return NextResponse.json(
      { error: "This is a Pro component. Send your license key as 'Authorization: Bearer <key>'.", docs: "https://odiaui.xyz/pricing" },
      { status: 401, headers: { "WWW-Authenticate": 'Bearer realm="odiaui"', "Cache-Control": "no-store" } },
    );
  }
  return NextResponse.json(bundle[name], { headers: { "Cache-Control": "private, no-store", "Access-Control-Allow-Origin": "*" } });
}
