import type { ReactNode } from "react";

export default function SectionHeading({
  icon,
  children,
}: {
  icon: string;
  children: ReactNode;
}) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
      <span aria-hidden>{icon}</span>
      {children}
    </h2>
  );
}
