import Link from "next/link";
import { connection } from "next/server";
import NavLinks from "./NavLinks";
import { WARD_NAME, WARD_TIME_ZONE } from "@/lib/ward";
import { auth } from "@/auth";
import { signOutAction } from "@/lib/auth-actions";

export default async function Header() {
  // Wait for a real request so the date is today's date, not the build date
  await connection();
  const session = await auth();

  const today = new Date().toLocaleDateString("en-US", {
    timeZone: WARD_TIME_ZONE,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-primary text-white print:hidden">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="text-2xl font-bold">
            {WARD_NAME}
          </Link>
          <p className="text-sm">{today}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <NavLinks
            label="Main navigation"
            links={[
              { href: "/", label: "Home" },
              { href: "/meetings", label: "Meetings" },
            ]}
          />
          {session?.user ? (
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded border border-white px-3 py-1 text-sm font-semibold hover:bg-white hover:text-primary"
              >
                Sign Out
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="rounded border border-white px-3 py-1 text-sm font-semibold hover:bg-white hover:text-primary"
            >
              Leader Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
