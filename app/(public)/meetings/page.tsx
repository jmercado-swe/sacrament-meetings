import MeetingCard from "@/components/MeetingCard";
import MeetingSearch from "@/components/MeetingSearch";
import Pagination from "@/components/Pagination";
import type { Metadata } from "next";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meetings-db";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: "All Meetings",
  description: "Search and browse current and past sacrament meeting programs.",
  openGraph: {
    title: "All Meetings | Sacrament Meeting Planner",
    description:
      "Search and browse current and past sacrament meeting programs.",
  },
};

interface MeetingsPageProps {
  searchParams?: Promise<{ query?: string; page?: string }>;
}

export default async function MeetingsPage({
  searchParams,
}: MeetingsPageProps) {
  const params = await searchParams;
  const query = params?.query ?? "";
  const currentPage = Number(params?.page) || 1;

  // Run both database queries at the same time
  const [meetings, totalPages, session] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
    auth(),
  ]);
  const canManage = Boolean(session?.user);

  return (
    <main>
      <h1 className="mb-4 text-3xl font-bold">All Meetings</h1>
      <MeetingSearch />

      {meetings.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {meetings.map((meeting) => (
            <MeetingCard
              key={meeting.id}
              meeting={meeting}
              canManage={canManage}
            />
          ))}
        </div>
      ) : (
        <p className="mt-4 text-gray-700">No meetings match your search.</p>
      )}

      <Pagination totalPages={totalPages} />
    </main>
  );
}
