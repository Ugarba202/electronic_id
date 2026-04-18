"use client";

import PageWrapper from "@/components/ui/PageWrapper";

export default function IDCard() {
  return (
    <PageWrapper>
      <div className="flex items-center justify-center h-screen">

        <div className="w-[320px] rounded-2xl p-5 bg-gradient-to-br from-green-900 to-green-600 text-white shadow-xl">

          <h2 className="text-sm opacity-80">ABU Computer Science</h2>

          <div className="mt-4">
            <h3 className="text-lg font-semibold">Usman Umar</h3>
            <p className="text-sm opacity-80">U20CS1234</p>
          </div>

          <div className="mt-6 flex justify-between items-end">
            <div className="text-xs opacity-80">
              <p>Dept: Computer Science</p>
              <p>Status: Active</p>
            </div>

            <div className="w-20 h-20 bg-white text-black flex items-center justify-center rounded">
              QR
            </div>
          </div>

        </div>

      </div>
    </PageWrapper>
  );
}