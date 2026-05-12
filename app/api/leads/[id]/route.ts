import { NextResponse } from "next/server";
import { getLead } from "@/lib/leads";
import { getSupabaseAdmin } from "@/lib/supabase";
import { LeadStatus } from "@/lib/types";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const lead = await getLead(id);

  if (!lead) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  return NextResponse.json({ lead });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase is not configured." }, { status: 500 });
    }

    const { id } = await params;
    const body = (await request.json()) as { status?: LeadStatus; notes?: string };
    const { data, error } = await supabase
      .from("leads")
      .update({
        status: body.status,
        notes: body.notes,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*, contacts:lead_contacts(*)")
      .single();

    if (error) throw new Error(error.message);
    return NextResponse.json({ lead: data });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not update lead." },
      { status: 500 },
    );
  }
}
