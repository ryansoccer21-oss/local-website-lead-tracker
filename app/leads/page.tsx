import { PageHeader } from "@/components/page-header";
import { LeadList } from "@/components/lead-list";
import { listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const leads = await listLeads();

  return (
    <>
      <PageHeader
        title="Leads"
        description="Saved businesses from Google Places where no website was listed at discovery time."
      />
      <LeadList leads={leads} />
    </>
  );
}
