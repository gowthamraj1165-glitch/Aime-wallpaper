"use client";

import { useCallback, useMemo, useState } from "react";
import type { Wallpaper } from "@/lib/types";
import { useDebounce } from "@/hooks/useDebounce";
import { useInView } from "@/hooks/useInView";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import WallpaperCard from "./WallpaperCard";

const PAGE_SIZE = 16;

export default function Gallery({ items }: { items: Wallpaper[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const q = useDebounce(query.trim().toLowerCase());

  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))).sort(), [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (category === "All" || i.category === category) &&
          (!q || `${i.title} ${i.category} ${i.tags.join(" ")}`.toLowerCase().includes(q))
      ),
    [items, category, q]
  );

  const loadMore = useCallback(() => setVisible((v) => v + PAGE_SIZE), []);
  const sentinel = useInView<HTMLDivElement>(loadMore);

  const reset = () => setVisible(PAGE_SIZE);

  return (
    <section className="mx-auto max-w-[1600px] px-4 pb-24 sm:px-8">
      <div className="sticky top-0 z-20 -mx-4 space-y-4 bg-ink-950/80 px-4 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <SearchBar value={query} onChange={(v) => { setQuery(v); reset(); }} />
        <CategoryFilter categories={categories} active={category} onChange={(c) => { setCategory(c); reset(); }} />
      </div>

      <p className="mb-4 mt-6 text-sm text-paper/50" aria-live="polite">
        {filtered.length} wallpaper{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="py-24 text-center text-paper/60">
          <p className="text-lg text-paper">Nothing matches “{query}”.</p>
          <p className="mt-2">Try a shorter word or pick another category.</p>
        </div>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {filtered.slice(0, visible).map((item, idx) => (
            <WallpaperCard key={item.id} item={item} priority={idx < 4} />
          ))}
        </div>
      )}

      {visible < filtered.length && <div ref={sentinel} className="h-10" aria-hidden />}
    </section>
  );
}
