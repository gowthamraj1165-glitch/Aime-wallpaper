"use client";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative w-full max-w-xl">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-paper/50"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title or tag, e.g. rain, shrine, neon"
        aria-label="Search wallpapers"
        className="w-full rounded-full border border-ink-700 bg-ink-900/80 py-3 pl-12 pr-5 text-paper placeholder:text-paper/40 outline-none transition focus:border-sakura-400 focus:ring-2 focus:ring-sakura-400/30"
      />
    </div>
  );
}
