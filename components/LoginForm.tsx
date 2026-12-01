"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { authenticate } from "@/lib/auth-actions";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/meetings";
  // Only allow redirects inside this site
  const redirectTo = callbackUrl.startsWith("/")
    ? callbackUrl
    : new URL(callbackUrl).pathname;

  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <form
      action={formAction}
      className="space-y-5 rounded border border-gray-300 bg-white p-6"
    >
      <div>
        <label htmlFor="email" className="block font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby="login-error"
          className="mt-1 w-full rounded border border-gray-400 bg-white px-3 py-2"
        />
      </div>
      <div>
        <label htmlFor="password" className="block font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          aria-describedby="login-error"
          className="mt-1 w-full rounded border border-gray-400 bg-white px-3 py-2"
        />
      </div>
      <input type="hidden" name="redirectTo" value={redirectTo} />

      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && <p className="text-sm text-red-700">{errorMessage}</p>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
      >
        {isPending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
