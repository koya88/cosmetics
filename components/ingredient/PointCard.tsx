const TONE_STYLES = {
  point: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    title: "text-emerald-800",
    icon: "✅",
  },
  caution: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    title: "text-amber-800",
    icon: "⚠️",
  },
  recommend: {
    bg: "bg-sky-50",
    border: "border-sky-200",
    title: "text-sky-800",
    icon: "💡",
  },
} as const;

/**
 * Highlighted callout card for merits ("POINT"), cautions ("注意"), and
 * "こんな人におすすめ" — the pieces of a section a skimming reader should
 * not miss even if they skip the surrounding prose.
 */
export default function PointCard({
  tone,
  title,
  items,
}: {
  tone: keyof typeof TONE_STYLES;
  title: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  const style = TONE_STYLES[tone];

  return (
    <div className={`rounded-xl border ${style.border} ${style.bg} p-4`}>
      <p className={`flex items-center gap-1.5 font-semibold ${style.title}`}>
        <span aria-hidden>{style.icon}</span>
        {title}
      </p>
      <ul className="mt-2 flex flex-col gap-1.5 text-sm text-slate-700">
        {items.map((item, index) => (
          <li key={index} className="flex gap-2">
            <span className="text-slate-400">・</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
