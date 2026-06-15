import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHeader({
  title,
  backHref,
  backLabel,
  children,
}: {
  title: ReactNode;
  backHref?: string;
  backLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {backHref && (
        <Link
          href={backHref}
          className="inline-flex items-center justify-center w-9 h-9 rounded-md border hover:bg-slate-50"
          aria-label={backLabel ?? "Back"}
        >
          <span aria-hidden>←</span>
        </Link>
      )}
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </div>
  );
}

