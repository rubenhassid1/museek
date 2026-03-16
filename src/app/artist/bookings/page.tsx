"use client";

import { useState } from "react";
import Link from "next/link";

type BookingStatus = "pending" | "upcoming" | "past" | "cancelled";

interface Booking {
  id: string;
  status: BookingStatus;
  bookerName: string;
  eventType: string;
  showName: string;
  date: string;
  time: string;
  venue: string;
  price: number;
  artistReceives: number;
  cancelReason?: string;
  completedDate?: string;
}

const mockBookings: Booking[] = [
  {
    id: "b-1",
    status: "pending",
    bookerName: "Sarah Johnson",
    eventType: "Wedding Reception",
    showName: "Jazz Cocktail Hour",
    date: "Mar 28, 2026",
    time: "7:00 PM",
    venue: "The Grand Ballroom, NYC",
    price: 600,
    artistReceives: 480,
  },
  {
    id: "b-2",
    status: "pending",
    bookerName: "James Wilson",
    eventType: "Birthday Party",
    showName: "Acoustic Duo Set",
    date: "Apr 2, 2026",
    time: "8:00 PM",
    venue: "Private Residence, Brooklyn",
    price: 400,
    artistReceives: 320,
  },
  {
    id: "b-3",
    status: "upcoming",
    bookerName: "Michael Chen",
    eventType: "Corporate Event",
    showName: "Full Band Package",
    date: "Mar 22, 2026",
    time: "6:30 PM",
    venue: "Skyline Lounge, Brooklyn",
    price: 1200,
    artistReceives: 960,
  },
  {
    id: "b-4",
    status: "past",
    bookerName: "David Park",
    eventType: "Private Party",
    showName: "Jazz Cocktail Hour",
    date: "Mar 5, 2026",
    time: "7:00 PM",
    venue: "Rooftop Bar, Manhattan",
    price: 400,
    artistReceives: 320,
    completedDate: "Mar 6, 2026",
  },
  {
    id: "b-5",
    status: "cancelled",
    bookerName: "Robert Kim",
    eventType: "Holiday Party",
    showName: "Full Band Package",
    date: "Mar 22, 2026",
    time: "8:00 PM",
    venue: "Event Center, NJ",
    price: 1200,
    artistReceives: 960,
    cancelReason: "Booker changed event date -- venue unavailable",
  },
];

const tabs = ["Pending Requests", "Upcoming", "Past", "Cancelled"] as const;
const tabToStatus: Record<(typeof tabs)[number], BookingStatus> = {
  "Pending Requests": "pending",
  Upcoming: "upcoming",
  Past: "past",
  Cancelled: "cancelled",
};

export default function ArtistBookingsPage() {
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]>("Pending Requests");
  const [bookings, setBookings] = useState(mockBookings);

  const filtered = bookings.filter(
    (b) => b.status === tabToStatus[activeTab]
  );

  const handleAccept = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "upcoming" as const } : b))
    );
  };

  const handleDecline = (id: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: "cancelled" as const,
              cancelReason: "Declined by artist",
            }
          : b
      )
    );
  };

  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your booking requests and upcoming gigs
          </p>
        </div>
        <Link
          href="/artist/calendar"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
            />
          </svg>
          Calendar View
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 overflow-x-auto rounded-xl bg-gray-100 p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-white text-[#4F46E5] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
            {tab === "Pending Requests" && pendingCount > 0 && (
              <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Booking Cards */}
      <div className="mt-6 space-y-4">
        {filtered.map((booking) => (
          <div
            key={booking.id}
            className={`rounded-2xl border bg-white p-6 ${
              booking.status === "pending"
                ? "border-[#4F46E5]/30"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-gray-900">
                    {booking.eventType}
                  </h3>
                  {booking.status === "pending" && (
                    <span className="rounded-full bg-[#F59E0B]/10 px-2.5 py-0.5 text-xs font-medium text-[#F59E0B]">
                      Pending
                    </span>
                  )}
                  {booking.status === "upcoming" && (
                    <span className="rounded-full bg-[#4F46E5]/10 px-2.5 py-0.5 text-xs font-medium text-[#4F46E5]">
                      Confirmed
                    </span>
                  )}
                  {booking.status === "past" && (
                    <span className="rounded-full bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10B981]">
                      Completed
                    </span>
                  )}
                  {booking.status === "cancelled" && (
                    <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-600">
                      Cancelled
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  {booking.showName} -- Booked by{" "}
                  <span className="font-medium text-gray-700">
                    {booking.bookerName}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">
                  ${booking.price}
                </p>
                <p className="text-xs text-gray-500">
                  You receive:{" "}
                  <span className="font-medium text-[#10B981]">
                    ${booking.artistReceives}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4 rounded-xl bg-gray-50 p-4">
              <div>
                <p className="text-xs text-gray-400">Date</p>
                <p className="mt-0.5 text-sm font-medium text-gray-900">
                  {booking.date}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Time</p>
                <p className="mt-0.5 text-sm font-medium text-gray-900">
                  {booking.time}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Venue</p>
                <p className="mt-0.5 text-sm font-medium text-gray-900">
                  {booking.venue}
                </p>
              </div>
            </div>

            {/* Status-specific content */}
            {booking.status === "pending" && (
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-[#F59E0B]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                  <span className="font-medium">
                    Respond within 24 hours to maintain your response rate
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleDecline(booking.id)}
                    className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => handleAccept(booking.id)}
                    className="rounded-lg bg-[#4F46E5] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
                  >
                    Accept
                  </button>
                </div>
              </div>
            )}

            {booking.status === "upcoming" && (
              <div className="mt-4 flex items-center gap-2 text-sm text-[#10B981]">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
                <span className="font-medium">
                  Payment held -- released the day after your event
                </span>
              </div>
            )}

            {booking.status === "past" && (
              <div className="mt-4 flex items-center gap-2 text-sm text-[#10B981]">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <span className="font-medium">
                  Payment released on {booking.completedDate}
                </span>
              </div>
            )}

            {booking.status === "cancelled" && booking.cancelReason && (
              <div className="mt-4 flex items-center gap-2 text-sm text-red-600">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                  />
                </svg>
                <span>Reason: {booking.cancelReason}</span>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            <p className="mt-4 text-sm text-gray-500">
              No {activeTab.toLowerCase()} bookings
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
