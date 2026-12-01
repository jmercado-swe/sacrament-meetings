import { redirect } from "next/navigation";
import { auth } from "@/auth";

// Layout for leader-facing pages. proxy.ts already redirects signed-out users;
// this check is a second layer of protection on the server.
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <p className="mb-6 rounded bg-yellow-100 p-3 text-sm text-gray-900">
        Signed in as {session.user.name ?? session.user.email}
      </p>
      {children}
    </div>
  );
}
