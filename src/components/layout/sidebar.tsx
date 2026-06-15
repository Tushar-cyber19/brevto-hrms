"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Employees",
    href: "/employees",
  },
  {
    name: "Offers",
    href: "/offers",
  },
  {
    name: "Agreements",
    href: "/agreements",
  },
  {
    name: "Certificates",
    href: "/certificates",
  },
  {
    name: "Settings",
    href: "/settings",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold">
          Brevto IMS
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          Employee & Intern Management
        </p>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block rounded-md px-3 py-2 transition ${
                  pathname === link.href
                    ? "bg-slate-700"
                    : "hover:bg-slate-800"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}