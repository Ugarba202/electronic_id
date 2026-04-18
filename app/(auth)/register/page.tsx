"use client";

import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";

export default function Register() {
  return (
    <div className="flex items-center justify-center h-screen">
      <FadeIn>
        <Card>
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Create Account
          </h2>

          <div className="space-y-3">
            <Input placeholder="Full Name" />
            <Input placeholder="Matric Number" />
            <Input placeholder="Department" />
            <Input placeholder="Password" type="password" />
          </div>

          <div className="mt-4">
            <Button>Register</Button>
          </div>
        </Card>
      </FadeIn>
    </div>
  );
}