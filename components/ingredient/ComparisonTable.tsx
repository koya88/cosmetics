import Link from "next/link";
import type { RelatedIngredientDiff } from "@/lib/ingredient-detail";

/**
 * "類似成分・関連成分との違い" table. Each row's ingredient name links to
 * its own detail page when it exists in the database (matched by name),
 * and renders as plain text otherwise.
 */
export default function ComparisonTable({
  items,
  idByName,
}: {
  items: RelatedIngredientDiff[];
  idByName: Map<string, string>;
}) {
  if (items.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[420px] text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-2 font-medium">成分</th>
            <th className="px-4 py-2 font-medium">この成分との違い</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => {
            const id = idByName.get(item.name);
            return (
              <tr key={item.name}>
                <td className="whitespace-nowrap px-4 py-3 align-top font-medium text-slate-800">
                  {id ? (
                    <Link href={`/ingredient/${id}`} className="text-emerald-700 hover:underline">
                      {item.name}
                    </Link>
                  ) : (
                    item.name
                  )}
                </td>
                <td className="px-4 py-3 align-top text-slate-600">{item.difference}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
