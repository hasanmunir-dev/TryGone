"use client";

import { useState } from "react";

/** Category filter over server-rendered cards, so every article is in the HTML. */
export function InsightsBrowser({ categories, items }: { categories: string[]; items: { slug: string; category: string; card: React.ReactNode }[] }) {
  const [category, setCategory] = useState("All");

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {["All", ...categories].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className="min-h-11 rounded-full border border-line px-4 text-sm text-muted-foreground transition-colors hover:border-forest hover:text-ink aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-paper"
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {category === "All" ? "all articles" : `${category} articles`}
      </p>
      <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.slug} hidden={category !== "All" && item.category !== category}>
            {item.card}
          </li>
        ))}
      </ul>
    </>
  );
}
