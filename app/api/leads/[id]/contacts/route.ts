import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { ContactType } from "@/lib/types";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase is not configured." }, { status: 500 });
    }

    const { id } = await params;
    const body = (await request.json()) as { contact_type?: ContactType; notes?: string };

    const { data, error } = await supabase
      .from("lead_contacts")
      .insert({
        lead_id: id,
        contact_type: body.contact_type ?? "call",
        notes: body.notes ?? null,
      })
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return NextResponse.json({ contact: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not record contact." },
      { status: 500 },
    );
  }
}
