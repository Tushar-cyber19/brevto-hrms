"use client";

export default function Header() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6">
      <h2 className="font-semibold text-lg">
        Brevto Internship Management System
      </h2>

      <button
        className="px-4 py-2 rounded-md bg-red-500 text-white"
      >
        Logout
      </button>
    </header>
  );
}