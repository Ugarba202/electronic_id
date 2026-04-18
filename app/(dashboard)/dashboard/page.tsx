"use client";

import PageWrapper from "@/components/ui/PageWrapper";
import Card from "@/components/ui/Card";
import Link from "next/link";
export default function Dashboard() {
    return (
        <PageWrapper>
            <div className="p-6 space-y-6">

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-semibold">Dashboard</h1>
                    <p className="text-gray-500 text-sm">
                        Welcome back, Usman 👋
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <Card>
                        <p className="text-sm text-gray-500">Matric Number</p>
                        <h2 className="text-xl font-semibold">U20CS1234</h2>
                    </Card>

                    <Card>
                        <p className="text-sm text-gray-500">Department</p>
                        <h2 className="text-xl font-semibold">Computer Science</h2>
                    </Card>

                    <Card>
                        <p className="text-sm text-gray-500">Status</p>
                        <h2 className="text-xl font-semibold text-green-600">
                            Active
                        </h2>
                    </Card>

                </div>
                <Link href="/dashboard/id-card">
                    <button className="bg-primary text-white px-4 py-2 rounded-xl">
                        View ID Card
                    </button>
                </Link>

                <Link href="/scan">
                    <button className="bg-accent text-white px-4 py-2 rounded-xl">
                        Scan ID
                    </button>
                </Link>
            </div>
        </PageWrapper>
    );
}