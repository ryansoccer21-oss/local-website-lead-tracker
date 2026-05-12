"use client";

import { useState } from "react";
import { CalendarSearch } from "lucide-react";

export function WeeklyRunner() {
  const [message, setMessage] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  async function runWeeklySearch() {
    setIsRunning(true);
    setMessage("");
    try {
      const response = await fetch("/api/weekly/run", { method: "POST" });
      const data = (await response.json()) as { saved?: number; reviewed?: number; error?: string };
      if (!response.ok) throw new Error(data.error ?? "Weekly search failed");
      setMessage(`Weekly search reviewed ${data.reviewed ?? 0} places and saved ${data.saved ?? 0} leads.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Weekly search failed");
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <section className="rounded-md border border-line bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Manual weekly search</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/65">
            This MVP starts weekly discovery only when you press the button. It checks a small default set of local
            categories and saves Google Places results with No Website Listed.
          </p>
        </div>
        <button
          type="button"
          onClick={runWeeklySearch}
          disabled={isRunning}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-ink px-5 font-semibold text-white disabled:opacity-55"
        >
          <CalendarSearch size={18} aria-hidden="true" />
          {isRunning ? "Running..." : "Run weekly search"}
        </button>
      </div>
      {message ? <p className="mt-5 rounded-md bg-field px-4 py-3 text-sm text-ink/70">{message}</p> : null}
    </section>
  );
}
