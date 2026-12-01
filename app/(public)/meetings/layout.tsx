import NavLinks from "@/components/NavLinks";
import type { NavLinkItem } from "@/components/NavLinks";
import { auth } from "@/auth";

export default async function MeetingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const links: NavLinkItem[] = [
    { href: "/meetings", label: "All Meetings", exact: true },
    { href: "/meetings/current", label: "This Sunday" },
  ];
  // Only signed-in leaders see the link to create meetings
  if (session?.user) {
    links.push({ href: "/meetings/new", label: "New Meeting" });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 border-b border-gray-300 pb-3 text-primary print:hidden">
        <NavLinks label="Meetings navigation" links={links} />
      </div>
      {children}
    </div>
  );
}
