import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHeader({
  title,
  backHref,
  backLink,
  backLabel,
  children,
}: {
  title: ReactNode;
  backHref?: string;
  backLink?: string;
  backLabel?: string;
  children?: ReactNode;
}) {
  const href = backLink || backHref;

  return (
    <div className="flex items-center gap-3 mb-6">
      {href && (
        <Link
          href={href}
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

