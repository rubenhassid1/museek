"use client";

import { useState } from "react";
import Link from "next/link";
import type { Notification, NotificationType } from "@/lib/types";

const mockNotifications: Notification[] = [
  {
    id: "n-1",
    userId: "artist-1",
    type: "booking_request",
    title: "New Booking Request",
    body: "Sarah Johnson wants to book Jazz Cocktail Hour for March 28th.",
    read: false,
    createdAt: "2026-03-15T14:30:00Z",
    link: "/artist/bookings",
  },
  {
    id: "n-2",
    userId: "artist-1",
    type: "new_message",
    title: "New Message",
    body: "Michael Chen sent you a message about the Full Band Package.",
    read: false,
    createdAt: "2026-03-15T12:00:00Z",
    link: "/artist/chat/chat-2",
  },
  {
    id: "n-3",
    userId: "artist-1",
    type: "booking_confirmed",
    title: "Booking Confirmed",
    body: "Your booking with Emma Davis for April 5th has been confirmed.",
    read: false,
    createdAt: "2026-03-15T09:15:00Z",
    link: "/artist/bookings",
  },
  {
    id: "n-4",
    userId: "artist-1",
    type: "payment_released",
    title: "Payment Released",
    body: "Payment of $320 has been released for your completed booking with David Park.",
    read: true,
    createdAt: "2026-03-14T18:00:00Z",
    link: "/artist/bookings",
  },
  {
    id: "n-5",
    userId: "artist-1",
    type: "new_review",
    title: "New Review",
    body: "Lisa Wang left a 5-star review for your Acoustic Duo Set performance.",
    read: true,
    createdAt: "2026-03-14T14:30:00Z",
    link: "/artist/shows",
  },
  {
    id: "n-6",
    userId: "artist-1",
    type: "gig_reminder",
    title: "Upcoming Gig Reminder",
    body: "Reminder: You have a booking tomorrow at 7:00 PM — Corporate Event with Michael Chen.",
    read: false,
    createdAt: "2026-03-14T10:00:00Z",
    link: "/artist/calendar",
  },
  {
    id: "n-7",
    userId: "artist-1",
    type: "work_offer",
    title: "Work Offer Received",
    body: "A booker has sent you a direct work offer for a private event on April 10th.",
    read: true,
    createdAt: "2026-03-13T16:45:00Z",
    link: "/artist/chat/chat-3",
  },
  {
    id: "n-8",
    userId: "artist-1",
    type: "booking_cancelled",
    title: "Booking Cancelled",
    body: "The booking with Robert Kim for March 22nd has been cancelled by the booker.",
    read: true,
    createdAt: "2026-03-13T11:20:00Z",
    link: "/artist/bookings",
  },
  {
    id: "n-9",
    userId: "artist-1",
    type: "backup_suggestion",
    title: "Backup Artist Opportunity",
    body: "You've been suggested as a backup artist for a wedding on April 1st. Tap to view details.",
    read: true,
    createdAt: "2026-03-12T15:00:00Z",
    link: "/artist/bookings",
  },
  {
    id: "n-10",
    userId: "artist-1",
    type: "artist_response_timeout",
    title: "Response Needed",
    body: "You have an unanswered inquiry from 2 days ago. Respond soon to maintain your response rate.",
    read: true,
    createdAt: "2026-03-12T08:00:00Z",
    link: "/artist/chat/chat-1",
  },
];

const filterTabs = ["All", "Bookings", "Messages", "Payments", "Reviews"] as const;

const typeToFilter: Record<NotificationType, (typeof filterTabs)[number]> = {
  booking_request: "Bookings",
  booking_confirmed: "Bookings",
  booking_declined: "Bookings",
  booking_cancelled: "Bookings",
  new_message: "Messages",
  payment_released: "Payments",
  new_review: "Reviews",
  gig_reminder: "Bookings",
  work_offer: "Messages",
  backup_suggestion: "Bookings",
  artist_response_timeout: "Messages",
};

const typeIconConfig: Record<
  NotificationType,
  { bg: string; color: string; icon: string }
> = {
  booking_request: { bg: "bg-[#4F46E5]/10", color: "text-[#4F46E5]", icon: "calendar" },
  booking_confirmed: { bg: "bg-[#10B981]/10", color: "text-[#10B981]", icon: "check" },
  booking_declined: { bg: "bg-red-100", color: "text-red-600", icon: "x" },
  booking_cancelled: { bg: "bg-red-100", color: "text-red-600", icon: "x" },
  new_message: { bg: "bg-blue-100", color: "text-blue-600", icon: "chat" },
  payment_released: { bg: "bg-[#10B981]/10", color: "text-[#10B981]", icon: "dollar" },
  new_review: { bg: "bg-[#F59E0B]/10", color: "text-[#F59E0B]", icon: "star" },
  gig_reminder: { bg: "bg-[#F59E0B]/10", color: "text-[#F59E0B]", icon: "bell" },
  work_offer: { bg: "bg-purple-100", color: "text-purple-600", icon: "briefcase" },
  backup_suggestion: { bg: "bg-[#4F46E5]/10", color: "text-[#4F46E5]", icon: "users" },
  artist_response_timeout: { bg: "bg-red-100", color: "text-red-600", icon: "clock" },
};

function NotificationIcon({ type }: { type: NotificationType }) {
  const config = typeIconConfig[type];
  const iconPaths: Record<string, string> = {
    calendar: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
    check: "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    x: "m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    chat: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
    dollar: "M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    star: "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z",
    bell: "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0",
    briefcase: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0",
    users: "M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z",
    clock: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  };

  return (
    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.bg}`}>
      <svg className={`h-5 w-5 ${config.color}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d={iconPaths[config.icon]} />
      </svg>
    </div>
  );
}

function getRelativeTime(dateStr: string): string {
  const now = new Date("2026-03-15T16:00:00Z");
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState<(typeof filterTabs)[number]>("All");

  const filtered = notifications.filter((n) => {
    if (activeTab === "All") return true;
    return typeToFilter[n.type] === activeTab;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="mt-1 text-sm text-gray-500">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
              : "You're all caught up"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Mark All Read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="mt-6 flex gap-1 overflow-x-auto rounded-xl bg-gray-100 p-1">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-white text-[#4F46E5] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="mt-6 space-y-2">
        {filtered.map((notification) => (
          <Link
            key={notification.id}
            href={notification.link}
            className={`flex items-start gap-4 rounded-2xl border p-4 transition-colors hover:bg-gray-50 ${
              notification.read
                ? "border-gray-200 bg-white"
                : "border-l-4 border-l-[#4F46E5] border-t-gray-200 border-r-gray-200 border-b-gray-200 bg-[#4F46E5]/5"
            }`}
          >
            <NotificationIcon type={notification.type} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3
                  className={`text-sm ${
                    notification.read ? "font-medium text-gray-700" : "font-semibold text-gray-900"
                  }`}
                >
                  {notification.title}
                </h3>
                <span className="shrink-0 text-xs text-gray-400">
                  {getRelativeTime(notification.createdAt)}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-gray-500">{notification.body}</p>
            </div>
            {!notification.read && (
              <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#4F46E5]" />
            )}
          </Link>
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
                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
              />
            </svg>
            <p className="mt-4 text-sm text-gray-500">No notifications in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
