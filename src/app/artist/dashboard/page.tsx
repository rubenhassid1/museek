"use client";

import { useState } from "react";
import Link from "next/link";

const metrics = [
  {
    label: "Profile Views",
    value: "1,247",
    change: "+12%",
    positive: true,
    icon: "M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  },
  {
    label: "Inquiries",
    value: "34",
    change: "+22%",
    positive: true,
    icon: "M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75",
  },
  {
    label: "Bookings",
    value: "8",
    change: "+15%",
    positive: true,
    icon: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
  },
  {
    label: "Revenue",
    value: "$4,200",
    change: "You receive: $3,360",
    positive: true,
    icon: "M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
];

const aiTips = [
  {
    id: 1,
    title: "Add a video to your Jazz Cocktail Hour show",
    body: "Shows with video get 3x more inquiries. Upload a 30-second clip of a recent performance to boost conversions.",
  },
  {
    id: 2,
    title: "Your response time is 4h -- top artists average 1h",
    body: "Faster responses increase booking rates by 40%. Enable push notifications to stay ahead.",
  },
  {
    id: 3,
    title: "Consider enabling backup availability",
    body: "You missed 3 potential bookings last month because you weren't listed as a backup. Turn this on in your profile.",
  },
];

const upcomingBookings = [
  {
    id: "b-1",
    date: "Mar 22, 2026",
    time: "7:00 PM",
    bookerName: "Sarah Johnson",
    eventType: "Wedding Reception",
    venue: "The Grand Ballroom, NYC",
    price: 600,
    daysUntil: 6,
  },
  {
    id: "b-2",
    date: "Mar 28, 2026",
    time: "6:30 PM",
    bookerName: "Michael Chen",
    eventType: "Corporate Event",
    venue: "Skyline Lounge, Brooklyn",
    price: 450,
    daysUntil: 12,
  },
  {
    id: "b-3",
    date: "Apr 5, 2026",
    time: "8:00 PM",
    bookerName: "Emma Davis",
    eventType: "Birthday Party",
    venue: "Private Residence, Manhattan",
    price: 400,
    daysUntil: 20,
  },
];

const recentActivity = [
  {
    id: "a-1",
    icon: "calendar",
    text: "New booking request from Sarah Johnson for Mar 22",
    time: "2h ago",
  },
  {
    id: "a-2",
    icon: "chat",
    text: "Michael Chen sent a message about the Corporate Event",
    time: "4h ago",
  },
  {
    id: "a-3",
    icon: "star",
    text: "Lisa Wang left a 5-star review on Acoustic Duo Set",
    time: "1d ago",
  },
  {
    id: "a-4",
    icon: "dollar",
    text: "Payment of $320 released for David Park booking",
    time: "1d ago",
  },
  {
    id: "a-5",
    icon: "eye",
    text: "Your Jazz Cocktail Hour show was viewed 47 times today",
    time: "2d ago",
  },
];

const quickActions = [
  {
    label: "Create Show",
    href: "/artist/shows/new",
    icon: "M12 4.5v15m7.5-7.5h-15",
  },
  {
    label: "Calendar",
    href: "/artist/calendar",
    icon: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
  },
  {
    label: "Messages",
    href: "/artist/chat",
    icon: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
  },
  {
    label: "Ads",
    href: "/artist/ads",
    icon: "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6",
  },
];

const activityIcons: Record<string, string> = {
  calendar:
    "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
  chat: "M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z",
  star: "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z",
  dollar:
    "M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  eye: "M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};

export default function ArtistDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, Marcus
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {new Date("2026-03-16").toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <Link
          href="/artist/profile"
          className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Edit Profile
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-gray-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5]/10">
                <svg
                  className="h-5 w-5 text-[#4F46E5]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={metric.icon}
                  />
                </svg>
              </div>
              <span
                className={`text-xs font-medium ${
                  metric.label === "Revenue"
                    ? "text-gray-500"
                    : "text-[#10B981]"
                }`}
              >
                {metric.change}
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900">
              {metric.value}
            </p>
            <p className="mt-1 text-sm text-gray-500">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* AI Tips */}
      <div className="mt-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F59E0B]/10">
            <svg
              className="h-5 w-5 text-[#F59E0B]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
              />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900">AI Tips</h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {aiTips.map((tip) => (
            <div
              key={tip.id}
              className="rounded-2xl border border-[#F59E0B]/20 bg-[#F59E0B]/5 p-5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F59E0B]/20">
                <svg
                  className="h-4 w-4 text-[#F59E0B]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                  />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-gray-900">
                {tip.title}
              </h3>
              <p className="mt-1 text-xs text-gray-600">{tip.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Bookings */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Upcoming Bookings
          </h2>
          <Link
            href="/artist/bookings"
            className="text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
          >
            View All
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {upcomingBookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#4F46E5]">
                  {booking.date}
                </span>
                <span className="rounded-full bg-[#4F46E5]/10 px-2.5 py-0.5 text-xs font-medium text-[#4F46E5]">
                  {booking.daysUntil}d away
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-500">{booking.time}</p>
              <h3 className="mt-2 font-semibold text-gray-900">
                {booking.eventType}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Booked by {booking.bookerName}
              </p>
              <p className="mt-1 text-xs text-gray-400">{booking.venue}</p>
              <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="text-sm font-bold text-gray-900">
                  ${booking.price}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10B981]">
                  <svg
                    className="h-3 w-3"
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
                  Payment held
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Activity
        </h2>
        <div className="mt-4 rounded-2xl border border-gray-200 bg-white">
          {recentActivity.map((activity, idx) => (
            <div
              key={activity.id}
              className={`flex items-center gap-4 px-5 py-4 ${
                idx !== recentActivity.length - 1
                  ? "border-b border-gray-100"
                  : ""
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="h-4 w-4 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={activityIcons[activity.icon]}
                  />
                </svg>
              </div>
              <p className="flex-1 text-sm text-gray-700">{activity.text}</p>
              <span className="shrink-0 text-xs text-gray-400">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-[#4F46E5] hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F46E5]/10">
                <svg
                  className="h-6 w-6 text-[#4F46E5]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={action.icon}
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-700">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
