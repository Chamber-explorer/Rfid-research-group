import type { ProductSpecGroup } from "@/lib/products";

export function SpecTable({
  groups,
  specsAvailable,
}: {
  groups: ProductSpecGroup[];
  specsAvailable: boolean;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.label} className="rounded-(--radius-md) border border-border bg-surface p-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            {group.label}
          </h3>
          <dl className="mt-3 space-y-2">
            {group.rows.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-4 border-t border-border/70 pt-2 first:border-t-0 first:pt-0">
                <dt className="text-sm text-foreground/80">{row.label}</dt>
                <dd className="text-right text-sm font-medium">
                  {specsAvailable && row.value ? (
                    row.value
                  ) : (
                    <span className="rounded-full bg-background px-2 py-0.5 text-xs text-muted">
                      pending
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
