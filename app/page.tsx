import Link from "next/link";
import { ArrowRight, CalendarDays, Search, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";

const cards = [
  {
    href: "/search",
    title: "Search Google Places",
    copy: "Find local businesses within 25 miles of Chelmsford, MA where the Places API returns No Website Listed.",
    icon: Search,
  },
  {
    href: "/weekly",
    title: "Run the weekly list",
    copy: "Use the manual weekly button to review common local categories without setting up automation yet.",
    icon: CalendarDays,
  },
  {
    href: "/leads",
    title: "Work saved leads",
    copy: "Review, contact, add notes, and move each business through a simple follow-up pipeline.",
    icon: Users,
  },
];

export default function HomePage() {
  return (
    <>
      <PageHeader
        title="Local Website Lead Tracker"
        description="A clean weekly workflow for finding and managing local website leads. The app uses the official Google Places API and treats every match as No Website Listed, not a definitive absence of a website."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href} className="rounded-md border border-line bg-white p-5 shadow-soft hover:border-moss">
              <Icon size={22} className="text-rust" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">{card.title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">{card.copy}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-moss">
                Open <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
