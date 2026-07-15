import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// NOTE: this is a simple file-based counter meant for local/dev use and
// hosts with a persistent filesystem. On serverless platforms (e.g. Vercel),
// the filesystem is read-only outside /tmp, so writes here will fail
// silently and the count will reset on every cold start. For a real
// persistent count in production, swap this for a small database or
// key-value store (Vercel KV, Supabase, etc.).

const filePath = path.join(process.cwd(), "data", "resume-count.json");

async function readCount(): Promise<number> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw).count ?? 0;
  } catch {
    return 0;
  }
}

async function writeCount(count: number) {
  try {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify({ count }));
  } catch {
    // best-effort only — see note above
  }
}

export async function GET() {
  const count = await readCount();
  return NextResponse.json({ count });
}

export async function POST() {
  const count = (await readCount()) + 1;
  await writeCount(count);
  return NextResponse.json({ count });
}
