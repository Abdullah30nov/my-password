import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import VaultEntry from "@/models/VaultEntry";
import { encrypt, decrypt } from "@/lib/crypto";

const fail = (e: unknown) => {
  console.error(e);
  return NextResponse.json(
    { error: e instanceof Error ? e.message : "Server error" },
    { status: 500 }
  );
};

export async function GET() {
  try {
    await connectDB();
    const entries = await VaultEntry.find().sort({ createdAt: -1 });
    return NextResponse.json(
entries.map((e) => ({
  _id: e._id,
  platform: e.platform,
  username: e.username || "",
  password: decrypt(e.password),
}))    );
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const { platform, username, password } = await req.json();
if (!platform || !username || !password)
  return NextResponse.json({ error: "platform, username and password required" }, { status: 400 });
const entry = await VaultEntry.create({ platform, username, password: encrypt(password) });
return NextResponse.json({ _id: entry._id, platform: entry.platform }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}

export async function PUT(req: Request) {
  try {
    await connectDB();
   const { id, platform, username, password } = await req.json();
await VaultEntry.findByIdAndUpdate(id, { platform, username, password: encrypt(password) });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();
    await VaultEntry.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}