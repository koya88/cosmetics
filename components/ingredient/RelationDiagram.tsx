import type { ReactNode } from "react";

/**
 * "成分 → 化粧品 → 肌への作用" relationship diagram: three stage cards
 * connected by arrows (→ on wide screens, ↓ on narrow ones), so the
 * reader sees at a glance where the ingredient sits in the chain from
 * raw material to an effect on skin.
 */
function StageCard({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 text-center">
      <div className="text-2xl">{icon}</div>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
        {label}
      </p>
      <div className="mt-2 text-sm text-slate-700">{children}</div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-emerald-400">
      <span className="text-2xl leading-none sm:hidden" aria-hidden>
        ↓
      </span>
      <span className="hidden text-2xl leading-none sm:inline" aria-hidden>
        →
      </span>
    </div>
  );
}

export default function RelationDiagram({
  ingredientName,
  inciName,
  products,
  categoryName,
  effect,
}: {
  ingredientName: string;
  inciName: string;
  products: string[];
  categoryName?: string;
  effect?: string;
}) {
  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      <StageCard icon="🧪" label="成分">
        <p className="font-medium">{ingredientName}</p>
        <p className="text-xs text-slate-400">{inciName}</p>
      </StageCard>

      <Arrow />

      <StageCard icon="🧴" label="化粧品">
        {products.length > 0 ? (
          <p>{products.slice(0, 3).join(" / ")}</p>
        ) : (
          <p className="text-slate-400">各種化粧品</p>
        )}
      </StageCard>

      <Arrow />

      <StageCard icon="✨" label="肌への作用">
        <p>{effect ?? categoryName ?? "スキンケア効果"}</p>
      </StageCard>
    </div>
  );
}
