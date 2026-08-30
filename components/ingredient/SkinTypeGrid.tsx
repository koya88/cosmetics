import type { SkinTypeFit } from "@/lib/ingredient-detail";

const FIT_STYLES = {
  good: { bg: "bg-emerald-50", border: "border-emerald-200", icon: "◎", color: "text-emerald-700" },
  neutral: { bg: "bg-slate-50", border: "border-slate-200", icon: "○", color: "text-slate-600" },
  caution: { bg: "bg-amber-50", border: "border-amber-200", icon: "△", color: "text-amber-700" },
} as const;

/** Grid of skin-type compatibility cards (乾燥肌・脂性肌・敏感肌・混合肌 など). */
export default function SkinTypeGrid({ items }: { items: SkinTypeFit[] }) {
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => {
        const style = FIT_STYLES[item.fit];
        return (
          <div
            key={item.skinType}
            className={`rounded-lg border ${style.border} ${style.bg} p-3 text-center`}
          >
            <p className={`text-xl font-bold ${style.color}`}>{style.icon}</p>
            <p className="mt-1 text-sm font-medium text-slate-800">{item.skinType}</p>
            {item.note && (
              <p className="mt-1 text-xs leading-snug text-slate-500">{item.note}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
