import type { StockStatus } from "@/types/product";

const STYLES: Record<StockStatus, string> = {
  "in-stock": "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/30",
  "low-stock": "bg-amber-500/10 text-amber-400 ring-1 ring-inset ring-amber-500/30",
  "out-of-stock": "bg-zinc-500/10 text-zinc-400 ring-1 ring-inset ring-zinc-500/30",
  preorder: "bg-sky-500/10 text-sky-400 ring-1 ring-inset ring-sky-500/30",
};

const LABELS: Record<StockStatus, string> = {
  "in-stock": "In Stock",
  "low-stock": "Low Stock",
  "out-of-stock": "Out of Stock",
  preorder: "Pre-Order",
};

export default function StockBadge({ status }: { status: StockStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
