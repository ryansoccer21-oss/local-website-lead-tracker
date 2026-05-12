import { NextResponse } from "next/server";
import { listLeads, saveLead } from "@/lib/leads";
import { SearchResult } from "@/lib/types";

export async function GET() {
  try {
    const leads = await listLeads();
    return NextResponse.json({ leads });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not load leads." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const result = (await request.json()) as SearchResult;
    if (!result.place_id || !result.name || !result.address) {
      return NextResponse.json({ error: "Lead is missing required place details." }, { status: 400 });
    }

    const lead = await saveLead(result);
    return NextResponse.json({ lead }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save lead." },
      { status: 500 },
    );
  }
}
