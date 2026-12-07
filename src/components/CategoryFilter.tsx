"use client";

interface Props {
  categories: string[];
  active: string;
  onChange: (c: string) => void;
}

export default function CategoryFilter({ categories, active, onChange }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Categories"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {["All", ...categories].map((c) => {
        const selected = c === active;
        return (
          <button
            key={c}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(c)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-sakura-400 ${
              selected
                ? "bg-sakura-400 text-ink-950"
                : "bg-ink-800 text-paper/70 hover:bg-ink-700 hover:text-paper"
            }`}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
