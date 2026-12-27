import { NextResponse } from "next/server";
import config from "src/lib/config";

export async function GET() {
  return NextResponse.json({ status: "ok", commit: config.commit });
}
