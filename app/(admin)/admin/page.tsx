"use client";

import Sidebar from "@/components/layout/Sidebar";

export default function Admin() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6 flex-1">
        <h1 className="text-2xl font-semibold">
          Admin Dashboard
        </h1>
      </div>
    </div>
  );
}