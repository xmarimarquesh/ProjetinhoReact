import { NextResponse } from "next/server";

const JAVA = process.env.JAVA_API_BASE;
const PASS_HEADERS = [ "authorization", "content-type" ];

function pickHeaders(h: Headers) {
  const out: Record<string,string> = {};
  for (const k of PASS_HEADERS) {
    const v = h.get(k);
    if (v) out[k] = v;
  }
  if (process.env.API_TOKEN) out["authorization"] = `Bearer ${process.env.API_TOKEN}`;
  return out;
}

async function relay(method: string, req: Request, path: string[]) {
  if (!JAVA) return NextResponse.json({ error: "JAVA_API_BASE não definido" }, { status: 500 });
  const url = new URL(req.url);
  const target = `${JAVA}/${path.join("/")}${url.search}`;
  const init: RequestInit = { method, headers: pickHeaders(req.headers) };
  if (method !== "GET" && method !== "HEAD") init.body = await req.text();
  const r = await fetch(target, init);
  const body = await r.text();
  const ct = r.headers.get("content-type") ?? "application/json";
  return new NextResponse(body, { status: r.status, headers: { "content-type": ct } });
}

export async function GET(req: Request, { params }: { params: { path: string[] }}) {
  return relay("GET", req, params.path);
}
export async function POST(req: Request, { params }: { params: { path: string[] }}) {
  return relay("POST", req, params.path);
}
export async function PUT(req: Request, { params }: { params: { path: string[] }}) {
  return relay("PUT", req, params.path);
}
export async function DELETE(req: Request, { params }: { params: { path: string[] }}) {
  return relay("DELETE", req, params.path);
}
