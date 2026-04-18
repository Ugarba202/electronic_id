"use client";

import PageWrapper from "@/components/ui/PageWrapper";

export default function ScanPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center h-screen space-y-6">

        <h1 className="text-2xl font-semibold">Scan ID</h1>

        {/* Camera Placeholder */}
        <div className="w-72 h-72 border-4 border-dashed border-gray-300 rounded-xl flex items-center justify-center">
          <p className="text-gray-400">Camera Scanner</p>
        </div>

        <p className="text-sm text-muted">
          Align QR code within the frame
        </p>

      </div>
    </PageWrapper>
  );
}