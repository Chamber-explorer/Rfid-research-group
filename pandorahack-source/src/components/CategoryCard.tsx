import Link from "next/link";
import * as Icons from "lucide-react";
import type { Category } from "@/types/product";
import type { LucideIcon } from "lucide-react";

export default function CategoryCard({ category }: { category: Category }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[category.icon] ?? Icons.Box;
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-950 to-zinc-900 p-6 min-h-[160px] transition-colors hover:border-emerald-500/40"
    >
      <Icon className="h-7 w-7 text-emerald-500" strokeWidth={1.5} />
      <div>
        <h3 className="text-base font-semibold text-white group-hover:text-emerald-400">
          {category.shortName}
        </h3>
        <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{category.description}</p>
      </div>
    </Link>
  );
}
