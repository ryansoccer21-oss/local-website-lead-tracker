import { LeadStatus } from "@/lib/types";

const labels: Record<LeadStatus, string> = {
  new: "New",
  reviewed: "Reviewed",
  contacted: "Contacted",
  follow_up: "Follow-up",
  closed: "Closed",
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-field px-2.5 py-1 text-xs font-semibold text-ink/75">
      {labels[status]}
    </span>
  );
}
