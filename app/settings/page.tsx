import { PageHeader } from "@/components/page-header";

export const dynamic = "force-dynamic";

const envRows = [
  ["SUPABASE_URL", "Supabase project URL"],
  ["SUPABASE_SERVICE_ROLE_KEY", "Server-only key for API routes"],
  ["GOOGLE_PLACES_API_KEY", "Official Google Places API key"],
];

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Add these environment variables locally and in Vercel before running live searches or saving leads."
      />
      <section className="rounded-md border border-line bg-white p-6 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-3 font-semibold">Variable</th>
                <th className="pb-3 font-semibold">Purpose</th>
                <th className="pb-3 font-semibold">Loaded</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {envRows.map(([name, purpose]) => (
                <tr key={name}>
                  <td className="py-4 font-mono text-xs">{name}</td>
                  <td className="py-4 text-ink/65">{purpose}</td>
                  <td className="py-4">{process.env[name] ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
