"use client";

import { useState } from "react";
import { Search, Save } from "lucide-react";
import { SearchResult } from "@/lib/types";

export function SearchPanel() {
  const [query, setQuery] = useState("restaurants");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [message, setMessage] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);

  async function runSearch() {
    setIsSearching(true);
    setMessage("");
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = (await response.json()) as { results?: SearchResult[]; error?: string };
      if (!response.ok) throw new Error(data.error ?? "Search failed");
      setResults(data.results ?? []);
      setMessage(`${data.results?.length ?? 0} places returned as No Website Listed.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Search failed");
    } finally {
      setIsSearching(false);
    }
  }

  async function saveLead(result: SearchResult) {
    setSavingId(result.place_id);
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Could not save lead");
      setMessage(`${result.name} saved.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save lead");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="rounded-md border border-line bg-white p-5 shadow-soft">
        <label className="text-sm font-semibold text-ink" htmlFor="query">
          Business category
        </label>
        <input
          id="query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="mt-2 h-11 w-full rounded-md border border-line bg-field px-3 outline-none focus:border-moss"
          placeholder="restaurants, dentists, roofers"
        />
        <button
          type="button"
          onClick={runSearch}
          disabled={isSearching || query.trim().length === 0}
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-ink px-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-55"
        >
          <Search size={17} aria-hidden="true" />
          {isSearching ? "Searching..." : "Search Google Places"}
        </button>
        {message ? <p className="mt-4 text-sm text-ink/65">{message}</p> : null}
      </section>

      <section className="rounded-md border border-line bg-white shadow-soft">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-lg font-semibold">Search results</h2>
          <p className="mt-1 text-sm text-ink/60">
            Results only include places where Google Places returns no website field.
          </p>
        </div>
        <div className="divide-y divide-line">
          {results.length === 0 ? (
            <div className="p-8 text-center text-ink/55">Run a search to review leads.</div>
          ) : (
            results.map((result) => (
              <article key={result.place_id} className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold">{result.name}</h3>
                    <p className="mt-2 text-sm text-ink/65">{result.address}</p>
                    <p className="mt-1 text-sm font-semibold text-rust">No Website Listed</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => saveLead(result)}
                    disabled={savingId === result.place_id}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-line px-3 text-sm font-semibold hover:border-moss disabled:opacity-55"
                  >
                    <Save size={16} aria-hidden="true" />
                    {savingId === result.place_id ? "Saving..." : "Save"}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
