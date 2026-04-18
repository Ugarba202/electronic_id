"use client";

import PageWrapper from "@/components/ui/PageWrapper";
import Card from "@/components/ui/Card";

export default function VerifyPage() {
  return (
    <PageWrapper>
      <div className="flex items-center justify-center h-screen">

        <Card>
          <div className="text-center space-y-4">

            <h1 className="text-xl font-semibold text-green-600">
              ✅ Verified
            </h1>

            <div>
              <p className="font-semibold">Usman Umar</p>
              <p className="text-sm text-muted">U20CS1234</p>
            </div>

            <div className="text-sm">
              <p>Department: Computer Science</p>
              <p>Status: Active</p>
            </div>

          </div>
        </Card>

      </div>
    </PageWrapper>
  );
}