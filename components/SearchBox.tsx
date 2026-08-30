"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

/**
 * Compact search box shown at the top of the category/ingredient/search
 * pages, so users can search again without going back to the home page.
 * Submits a normal GET request to /search?q=... so it works even without
 * JavaScript, and pre-fills the current query when already on the search
 * page.
 */
export default function SearchBox() {
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");

  return (
    <form action="/search" method="get" className="w-full sm:max-w-sm">
      <label htmlFor="search-input" className="sr-only">
        成分名で検索
      </label>
      <div className="relative">
        <input
          id="search-input"
          type="search"
          name="q"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="成分名・INCI名で検索(例: ヒアルロン酸)"
          className="w-full rounded-full border border-slate-300 bg-white px-4 py-2 pr-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
        <button
          type="submit"
          aria-label="検索"
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </form>
  );
}
