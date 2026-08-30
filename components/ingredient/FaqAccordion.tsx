import type { FaqItem } from "@/lib/ingredient-detail";

/**
 * FAQ accordion built on native <details>/<summary> — expand/collapse
 * without any client JavaScript.
 */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {items.map((item, index) => (
        <details
          key={index}
          className="group rounded-lg border border-slate-200 bg-white p-4 open:border-emerald-200"
        >
          <summary className="flex cursor-pointer list-none items-start gap-2 font-medium text-slate-800 marker:content-none">
            <span className="text-emerald-600">Q.</span>
            <span className="flex-1">{item.question}</span>
            <span className="text-slate-400 transition-transform group-open:rotate-180">
              ▾
            </span>
          </summary>
          <p className="mt-3 flex gap-2 text-sm leading-relaxed text-slate-600">
            <span className="font-medium text-slate-400">A.</span>
            <span>{item.answer}</span>
          </p>
        </details>
      ))}
    </div>
  );
}
