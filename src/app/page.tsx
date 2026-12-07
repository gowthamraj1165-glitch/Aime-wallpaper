import Gallery from "@/components/Gallery";
import { getWallpapers } from "@/lib/data";

export const revalidate = 300;

export default async function Home() {
  const items = await getWallpapers();

  return (
    <main>
      <header className="mx-auto max-w-[1600px] px-4 pb-6 pt-16 sm:px-8 sm:pt-24">
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
          Wallpapers for the screen you stare at most.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-paper/60">
          Full-resolution anime art, sorted by mood. Pick one and save it in a single click.
        </p>
      </header>
      <Gallery items={items} />
      <footer className="border-t border-ink-800 py-8 text-center text-sm text-paper/40">
        Hanabi Walls. All artwork belongs to its respective creators.
      </footer>
    </main>
  );
}
