import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DB_FILE = path.join(process.cwd(), "data", "enquiries.json");

function readDB() {
  try {
    if (!fs.existsSync(path.dirname(DB_FILE))) fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify([]));
    return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
  } catch { return []; }
}

function writeDB(data: unknown[]) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, company, service, budget, message } = body;

    if (!name || !email || !service || !message) {
      return NextResponse.json({ error: "Name, email, service, and message are required." }, { status: 400 });
    }

    const enquiries = readDB();
    const newEnquiry = {
      id: Date.now().toString(),
      name, email, phone: phone || "", company: company || "",
      service, budget: budget || "", message,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    enquiries.unshift(newEnquiry);
    writeDB(enquiries);

    return NextResponse.json({ success: true, message: "Enquiry received." });
  } catch (e) {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

export async function GET() {
  const enquiries = readDB();
  return NextResponse.json(enquiries);
}
