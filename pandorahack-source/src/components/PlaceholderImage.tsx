import { ImageOff } from "lucide-react";

// NOTE: This project ships without licensed product photography yet.
// PlaceholderImage renders a deterministic, branded placeholder tile so
// every product/category visually reads as a "sample image" rather than
// a real photo. Swap in real photography by replacing this component's
// usage with <img>/<Image> pointed at real asset URLs.

const PALETTES = [
  "from-zinc-900 to-zinc-700",
  "from-emerald-950 to-zinc-900",
  "from-zinc-800 to-emerald-900",
  "from-neutral-900 to-neutral-700",
  "from-emerald-900 to-black",
];

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export default function PlaceholderImage({
  seed,
  label,
  className = "",
  aspect = "aspect-square",
}: {
  seed: string;
  label?: string;
  className?: string;
  aspect?: string;
}) {
  const palette = PALETTES[hashString(seed) % PALETTES.length];
  return (
    <div
      className={`relative w-full ${aspect} overflow-hidden rounded-xl bg-gradient-to-br ${palette} flex flex-col items-center justify-center text-center ${className}`}
    >
      <ImageOff className="h-8 w-8 text-white/30 mb-2" strokeWidth={1.5} />
      <span className="px-3 text-[11px] uppercase tracking-wider text-white/50 font-medium">
        Sample image
      </span>
      {label ? (
        <span className="mt-1 px-4 text-xs text-white/70 line-clamp-2">{label}</span>
      ) : null}
    </div>
  );
}
