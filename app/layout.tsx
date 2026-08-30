import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import "./globals.css";
import SearchBox from "@/components/SearchBox";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "化粧品成分データベース",
  description:
    "化粧品に使われる成分を検索・カテゴリ別に調べられる成分データベースサイトです。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-800">
        <header className="border-b border-slate-200 bg-white sticky top-0 z-10">
          <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="shrink-0">
              <span className="text-lg font-bold tracking-tight text-emerald-700">
                成分データベース
              </span>
              <span className="ml-2 hidden text-sm text-slate-400 sm:inline">
                化粧品成分をかんたん検索
              </span>
            </Link>
            <Suspense fallback={<div className="h-10 w-full sm:w-80" />}>
              <SearchBox />
            </Suspense>
          </div>
        </header>

        <main className="flex-1 w-full">{children}</main>

        <footer className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-500">
            <p>
              成分データは
              <a
                href="https://ec.europa.eu/growth/tools-databases/cosing/"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 text-emerald-700 underline"
              >
                CosIng(欧州委員会 化粧品成分データベース)
              </a>
              等の公的データベースおよびオリジナルの解説文を基にしています。個別の効果・効能を保証するものではありません。
            </p>
            <p className="mt-2">&copy; {new Date().getFullYear()} 成分データベース</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
