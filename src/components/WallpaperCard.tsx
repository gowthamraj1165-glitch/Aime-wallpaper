"use client";

import Image from "next/image";
import { useState } from "react";
import type { Wallpaper } from "@/lib/types";
import { blurPlaceholder, downloadImage } from "@/lib/download";

export default function WallpaperCard({ item, priority = false }: { item: Wallpaper; priority?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const onDownload = async () => {
    setBusy(true);
    await downloadImage(item.src, item.title);
    setBusy(false);
  };

  return (
    <figure className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-ink-800">
      <Image
        src={item.src}
        alt={item.title}
        width={item.width}
        height={item.height}
        sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        quality={75}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        placeholder="blur"
        blurDataURL={blurPlaceholder(item.width, item.height)}
        onLoad={() => setLoaded(true)}
        className={`h-auto w-full transition duration-700 group-hover:scale-[1.03] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      {!loaded && <div className="absolute inset-0 -z-0 animate-pulse bg-ink-800" aria-hidden />}

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink-950/90 via-ink-950/40 to-transparent p-4 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        <div className="min-w-0">
          <p className="truncate font-medium text-paper">{item.title}</p>
          <p className="text-xs text-paper/60">
            {item.category} · {item.width}×{item.height}
          </p>
        </div>
        <button
          onClick={onDownload}
          disabled={busy}
          aria-label={`Download ${item.title}`}
          className="shrink-0 rounded-full bg-sakura-400 px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-sakura-300 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          {busy ? "Saving…" : "Download"}
        </button>
      </figcaption>
    </figure>
  );
}
