export const dynamic = "force-static";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-140px)] flex-col items-center justify-center px-4">
      <div className="flex w-full max-w-xl flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          成分データベース
        </h1>
        <p className="text-slate-500">
          化粧品成分の名称・INCI名・効果・安全性情報を検索できます
        </p>

        <form action="/search" method="get" className="w-full">
          <label htmlFor="home-search-input" className="sr-only">
            成分名で検索
          </label>
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            >
              <path
                fillRule="evenodd"
                d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                clipRule="evenodd"
              />
            </svg>
            <input
              id="home-search-input"
              type="search"
              name="q"
              autoFocus
              placeholder="成分名・INCI名で検索(例: ヒアルロン酸)"
              className="w-full rounded-full border border-slate-200 bg-white py-4 pl-12 pr-5 text-base text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-100"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
