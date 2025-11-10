import { analyzeProfile, type UserProfile } from "@/lib/analysis";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const profile = (await req.json()) as UserProfile;
    const result = analyzeProfile(profile);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
