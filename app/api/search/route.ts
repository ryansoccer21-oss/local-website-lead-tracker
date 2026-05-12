import { NextResponse } from "next/server";
import { searchNoWebsiteListed } from "@/lib/places";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { query?: string };
    const query = body.query?.trim();

    if (!query) {
      return NextResponse.json({ error: "Enter a business category to search." }, { status: 400 });
    }

    const results = await searchNoWebsiteListed(query);
    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Search failed." },
      { status: 500 },
    );
  }
}
