"use client";
import Link from "next/link";
import { useState } from "react";
import type { DealTab } from "@/lib/deals";
import { ProductCard } from "@/components/ProductCard";

/** Discounted products picked at build time, in tabs. Hidden when there are no deals. */
export function DealZone({ tabs }: { tabs: DealTab[] }) {
  const [chosen, setChosen] = useState(tabs[0]?.id);
  const tab = tabs.find((t) => t.id === chosen) ?? tabs[0];
  if (!tab) return null;
  return (
    <section className="section deals" id="deals" aria-labelledby="deals-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="deals-title">Deal zone</h2>
          {tab.href && (
            <Link href={tab.href}>
              View all<span className="sr-only"> {tab.label}</span>
            </Link>
          )}
        </div>
        {tabs.length > 1 && (
          <div className="deal-tabs" role="group" aria-label="Kind of deal">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                className="deal-tab"
                aria-pressed={t === tab}
                onClick={() => setChosen(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
        <div className="grid deal-grid" key={tab.id}>
          {tab.cards.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
