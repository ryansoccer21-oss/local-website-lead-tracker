import { NextResponse } from "next/server";
import { saveLead } from "@/lib/leads";
import { searchNoWebsiteListed } from "@/lib/places";

const weeklyCategories = ["restaurants", "dentists", "roofers", "plumbers", "landscapers"];

export async function POST() {
  try {
    let reviewed = 0;
    let saved = 0;

    for (const category of weeklyCategories) {
      const results = await searchNoWebsiteListed(category);
      reviewed += results.length;

      for (const result of results) {
        await saveLead(result);
        saved += 1;
      }
    }

    return NextResponse.json({ reviewed, saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Weekly search failed." },
      { status: 500 },
    );
  }
}
