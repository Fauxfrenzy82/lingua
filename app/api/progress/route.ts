import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const { data: session } = await auth.getSession();
  if (!session?.user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const sql = getDb();
  const rows = await sql`SELECT state FROM learner_state WHERE user_id = ${session.user.id} LIMIT 1`;
  return NextResponse.json({ state: rows[0]?.state ?? null });
}

export async function PUT(request: Request) {
  const { data: session } = await auth.getSession();
  if (!session?.user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const state = await request.json();
  if (!state || typeof state !== "object" || Array.isArray(state) || JSON.stringify(state).length > 200_000) {
    return NextResponse.json({ error: "Invalid progress payload" }, { status: 400 });
  }
  const sql = getDb();
  await sql`INSERT INTO learner_state (user_id, state, updated_at) VALUES (${session.user.id}, ${JSON.stringify(state)}::jsonb, now()) ON CONFLICT (user_id) DO UPDATE SET state = EXCLUDED.state, updated_at = now()`;
  return NextResponse.json({ ok: true });
}
