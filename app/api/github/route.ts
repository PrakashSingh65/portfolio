import { NextResponse } from "next/server";
import { getGitHubActivity } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  const data = await getGitHubActivity();
  if (!data) {
    return NextResponse.json(
      { error: "GitHub activity is currently unavailable." },
      { status: 503 }
    );
  }
  return NextResponse.json({ data }, { status: 200 });
}
