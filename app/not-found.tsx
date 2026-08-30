import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-slate-900">
        ページが見つかりません
      </h1>
      <p className="text-slate-500">
        お探しのページは存在しないか、移動または削除された可能性があります。
      </p>
      <Link
        href="/"
        className="rounded-full bg-emerald-700 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-800"
      >
        トップページに戻る
      </Link>
    </div>
  );
}
