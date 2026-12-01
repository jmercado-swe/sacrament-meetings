import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Leader Sign In",
  description:
    "Bishopric members sign in to create and edit sacrament meeting programs.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Leader Sign In</h1>
      <p className="mb-6 text-gray-700">
        Bishopric members sign in to manage the meeting schedule.
      </p>
      {/* useSearchParams needs a Suspense boundary */}
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
