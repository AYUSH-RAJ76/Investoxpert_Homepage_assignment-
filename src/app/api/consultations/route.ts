import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const fields = ["name", "phone", "email", "city", "context"] as const;
  const entry = Object.fromEntries(fields.map((key) => [
    key, typeof body?.[key] === "string" ? body[key].trim().slice(0, 250) : "",
  ]));
  if (!entry.name || entry.phone.replace(/\D/g, "").length < 7 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email) || !entry.city) {
    return NextResponse.json({ error: "Please check your contact details." }, { status: 400 });
  }
  try {
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, "consultations.jsonl"),
      JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }) + "\n", "utf8");
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save your request. Please try again." }, { status: 500 });
  }
}
