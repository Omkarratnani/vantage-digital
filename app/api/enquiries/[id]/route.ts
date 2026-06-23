import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DB_FILE = path.join(process.cwd(), "data", "enquiries.json");

function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) return [];
    return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
  } catch { return []; }
}
function writeDB(data: unknown[]) { fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); }

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const enquiries = readDB();
  const idx = enquiries.findIndex((e: any) => e.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  enquiries[idx] = { ...enquiries[idx], ...body };
  writeDB(enquiries);
  return NextResponse.json(enquiries[idx]);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const enquiries = readDB();
  const filtered = enquiries.filter((e: any) => e.id !== id);
  writeDB(filtered);
  return NextResponse.json({ success: true });
}
