import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { getLead } from "@/lib/leads";

export const dynamic = "force-dynamic";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await getLead(id);
  if (!lead) notFound();

  return (
    <>
      <Link href="/leads" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-moss">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to leads
      </Link>
      <PageHeader title={lead.name} description={lead.address} />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-md border border-line bg-white p-6 shadow-soft">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={lead.status} />
            <span className="rounded-md bg-gold/20 px-2.5 py-1 text-xs font-semibold text-rust">
              No Website Listed
            </span>
          </div>
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd className="mt-1 text-ink/65">{lead.phone ?? "Not listed"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Category</dt>
              <dd className="mt-1 text-ink/65">{lead.category ?? "Uncategorized"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Last checked</dt>
              <dd className="mt-1 text-ink/65">{new Date(lead.last_checked_at).toLocaleDateString()}</dd>
            </div>
            <div>
              <dt className="font-semibold">Google Place ID</dt>
              <dd className="mt-1 break-all text-ink/65">{lead.google_place_id}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <h2 className="font-semibold">Notes</h2>
            <p className="mt-2 rounded-md bg-field p-4 text-sm leading-6 text-ink/70">{lead.notes || "No notes yet."}</p>
          </div>
        </section>
        <aside className="rounded-md border border-line bg-white p-6 shadow-soft">
          <h2 className="font-semibold">Contact history</h2>
          <div className="mt-4 space-y-3">
            {lead.contacts.length === 0 ? (
              <p className="text-sm text-ink/60">No contact attempts recorded.</p>
            ) : (
              lead.contacts.map((contact) => (
                <div key={contact.id} className="rounded-md border border-line p-3 text-sm">
                  <p className="font-semibold capitalize">{contact.contact_type.replace("_", " ")}</p>
                  <p className="mt-1 text-ink/60">{new Date(contact.contacted_at).toLocaleDateString()}</p>
                  {contact.notes ? <p className="mt-2 text-ink/70">{contact.notes}</p> : null}
                </div>
              ))
            )}
          </div>
          {lead.google_maps_url ? (
            <a
              href={lead.google_maps_url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-md border border-line px-3 text-sm font-semibold hover:border-moss"
            >
              View Google Place <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : null}
        </aside>
      </div>
    </>
  );
}
