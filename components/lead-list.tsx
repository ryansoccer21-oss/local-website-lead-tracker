import Link from "next/link";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { Lead } from "@/lib/types";
import { StatusBadge } from "@/components/status-badge";

export function LeadList({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-line bg-white p-8 text-center text-ink/60">
        No leads saved yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-line bg-white shadow-soft">
      <div className="divide-y divide-line">
        {leads.map((lead) => (
          <Link key={lead.id} href={`/leads/${lead.id}`} className="block p-5 hover:bg-field/60">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-semibold">{lead.name}</h2>
                  <StatusBadge status={lead.status} />
                  <span className="rounded-md bg-gold/20 px-2.5 py-1 text-xs font-semibold text-rust">
                    No Website Listed
                  </span>
                </div>
                <p className="mt-2 flex items-start gap-2 text-sm text-ink/65">
                  <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {lead.address}
                </p>
                {lead.phone ? (
                  <p className="mt-1 flex items-center gap-2 text-sm text-ink/65">
                    <Phone size={16} aria-hidden="true" />
                    {lead.phone}
                  </p>
                ) : null}
              </div>
              {lead.google_maps_url ? (
                <span className="inline-flex items-center gap-2 text-sm font-medium text-moss">
                  Google Place <ExternalLink size={15} aria-hidden="true" />
                </span>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
