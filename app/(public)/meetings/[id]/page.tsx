import { notFound } from "next/navigation";
import MeetingDetail from "@/components/MeetingDetail";
import PrintButton from "@/components/PrintButton";
import { getBaseUrl } from "@/lib/base-url";
import type { Metadata } from "next";
import type { SacramentMeeting } from "@/lib/types";
import { getMeetingById } from "@/lib/meetings-db";
import { meetingTypeLabels } from "@/lib/labels";
import { formatMeetingDate } from "@/lib/ward";

interface MeetingPageProps {
  params: Promise<{ id: string }>;
}

// Builds the tab title from the meeting's date, like "Sunday, November 15, 2026 | Sacrament Meeting Planner"
export async function generateMetadata({
  params,
}: MeetingPageProps): Promise<Metadata> {
  const { id } = await params;
  const meetingId = Number(id);
  const meeting =
    Number.isInteger(meetingId) && meetingId > 0
      ? await getMeetingById(meetingId)
      : null;

  if (!meeting) {
    return { title: "Meeting Not Found" };
  }

  const date = formatMeetingDate(meeting.date);
  return {
    title: date,
    description: `${meetingTypeLabels[meeting.meetingType]} program for ${date}, conducted by ${meeting.conducting}.`,
  };
}

export default async function MeetingPage({ params }: MeetingPageProps) {
  const { id } = await params;
  const baseUrl = await getBaseUrl();
  const response = await fetch(`${baseUrl}/api/meetings/${id}`, {
    cache: "no-store",
  });

  // 400 (bad id) and 404 (not found) both show the "not found" page
  if (response.status === 400 || response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Could not load this meeting");
  }

  const meeting: SacramentMeeting = await response.json();

  return (
    <main>
      <div className="mb-4 flex justify-end">
        <PrintButton />
      </div>
      <MeetingDetail meeting={meeting} />
    </main>
  );
}
