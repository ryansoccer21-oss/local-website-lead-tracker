import { Lead, LeadStatus, SearchResult } from "@/lib/types";
import { getSupabaseAdmin } from "@/lib/supabase";

const demoLeads: Lead[] = [
  {
    id: "demo-1",
    google_place_id: "demo-place-1",
    name: "Example Chelmsford Service Co.",
    address: "Chelmsford, MA",
    phone: null,
    category: "Local service",
    google_maps_url: null,
    website_status: "No Website Listed",
    status: "new",
    notes: "Demo lead shown until Supabase is configured.",
    last_checked_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    contacts: [],
  },
];

export async function listLeads(): Promise<Lead[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return demoLeads;

  const { data, error } = await supabase
    .from("leads")
    .select("*, contacts:lead_contacts(*)")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Lead[];
}

export async function getLead(id: string): Promise<Lead | null> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return demoLeads.find((lead) => lead.id === id) ?? null;

  const { data, error } = await supabase
    .from("leads")
    .select("*, contacts:lead_contacts(*)")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Lead;
}

export async function saveLead(result: SearchResult): Promise<Lead> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase
    .from("leads")
    .upsert(
      {
        google_place_id: result.place_id,
        name: result.name,
        address: result.address,
        phone: result.phone,
        category: result.category,
        google_maps_url: result.google_maps_url,
        website_status: "No Website Listed",
        status: "new" satisfies LeadStatus,
        last_checked_at: new Date().toISOString(),
      },
      { onConflict: "google_place_id" },
    )
    .select("*, contacts:lead_contacts(*)")
    .single();

  if (error) throw new Error(error.message);
  return data as Lead;
}
