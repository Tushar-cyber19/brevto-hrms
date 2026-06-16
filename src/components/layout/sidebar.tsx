"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const navigationGroups = [
  {
    label: "Main",
    items: [
      { name: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    label: "Intern Management",
    items: [
      { name: "Interns", href: "/interns" },
      { name: "Create Intern", href: "/interns/new" },
    ],
  },
  {
    label: "Documents",
    items: [
      { name: "Offers", href: "/offers" },
      { name: "Agreements", href: "/agreements" },
      { name: "Certificates", href: "/certificates" },
    ],
  },
  {
    label: "Email",
    items: [
      { name: "Email Logs", href: "/emails" },
    ],
  },
  {
    label: "Templates",
    items: [
      { name: "All Templates", href: "/templates" },
      { name: "Offer Templates", href: "/templates/offers" },
      { name: "Agreement Templates", href: "/templates/agreements" },
      { name: "Email Templates", href: "/templates/emails" },
    ],
  },
  {
    label: "Administration",
    items: [
      { name: "Users", href: "/users" },
      { name: "Audit Logs", href: "/audit" },
      { name: "Settings", href: "/settings" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(["Main"])
  );

  const toggleGroup = (label: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(label)) {
      newExpanded.delete(label);
    } else {
      newExpanded.add(label);
    }
    setExpandedGroups(newExpanded);
  };

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen overflow-y-auto">
      <div className="p-6 border-b border-slate-700 sticky top-0 bg-slate-900">
        <h1 className="text-xl font-bold">
          Brevto HRMS
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          HR Management System
        </p>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {navigationGroups.map((group) => (
            <li key={group.label}>
              <div
                onClick={() => toggleGroup(group.label)}
                className={`flex items-center justify-between rounded-md px-3 py-2 transition cursor-pointer ${
                  expandedGroups.has(group.label)
                    ? "bg-slate-700"
                    : "hover:bg-slate-800"
                }`}
              >
                <span className="text-xs font-semibold text-slate-300">
                  {group.label}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition ${
                    expandedGroups.has(group.label) ? "rotate-180" : ""
                  }`}
                />
              </div>

              {expandedGroups.has(group.label) && (
                <ul className="space-y-1 mt-2 ml-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block rounded-md px-3 py-2 text-sm transition ${
                          pathname === item.href ||
                          pathname.startsWith(item.href + "/")
                            ? "bg-blue-600 text-white"
                            : "text-slate-300 hover:bg-slate-800"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700 mt-auto">
        <Link
          href="/logout"
          className="block rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-red-900 transition text-center"
        >
          Logout
        </Link>
      </div>
    </aside>
  );
}