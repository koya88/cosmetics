import Link from "next/link";

export default function CategoryCard({
  slug,
  name,
  description,
  count,
}: {
  slug: string;
  name: string;
  description?: string | null;
  count?: number;
}) {
  return (
    <Link
      href={`/category/${slug}`}
      className="group flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800 group-hover:text-emerald-700">
          {name}
        </h3>
        {typeof count === "number" && (
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
            {count}件
          </span>
        )}
      </div>
      {description && (
        <p className="line-clamp-2 text-sm text-slate-500">{description}</p>
      )}
    </Link>
  );
}
