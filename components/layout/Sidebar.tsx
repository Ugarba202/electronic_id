"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white border-r border-border p-6 flex flex-col">

      <h2 className="text-lg font-semibold mb-6">ABU CS</h2>

      <nav className="space-y-4 text-sm">

        <Link href="/dashboard" className="block text-muted hover:text-primary">
          Dashboard
        </Link>

        <Link href="/dashboard/id-card" className="block text-muted hover:text-primary">
          ID Card
        </Link>

        <Link href="/scan" className="block text-muted hover:text-primary">
          Scan
        </Link>

        <Link href="/admin" className="block text-muted hover:text-primary">
          Admin
        </Link>

      </nav>
    </div>
  );
}