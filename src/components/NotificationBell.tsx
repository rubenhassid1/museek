"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

const mockNotifs = [
  { id: "1", title: "Booking Confirmed", body: "Elena Strings accepted your booking for Mar 28", time: "2h ago", read: false, link: "/bookings" },
  { id: "2", title: "New Message", body: "Marcus Rivera sent you a message", time: "4h ago", read: false, link: "/chat" },
  { id: "3", title: "Payment Released", body: "$1,200 released for Jazz Quartet booking", time: "1d ago", read: true, link: "/bookings" },
  { id: "4", title: "Backup Artist Available", body: "3 backup artists found for your Apr 5 event", time: "1d ago", read: true, link: "/bookings" },
];

export default function NotificationBell() {
  const { isArtist } = useAuth();
  const [open, setOpen] = useState(false);
  const unreadCount = mockNotifs.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 transition-colors"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-80 rounded-xl border border-gray-200 bg-white shadow-lg animate-fade-in">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <h3 className="font-semibold text-sm text-gray-900">Notifications</h3>
            <Link
              href={isArtist ? "/artist/notifications" : "/bookings"}
              className="text-xs text-[#4F46E5] hover:underline"
              onClick={() => setOpen(false)}
            >
              View All
            </Link>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {mockNotifs.map((n) => (
              <Link
                key={n.id}
                href={n.link}
                className={`block px-4 py-3 hover:bg-gray-50 transition-colors ${!n.read ? "bg-indigo-50/50" : ""}`}
                onClick={() => setOpen(false)}
              >
                <div className="flex items-start gap-3">
                  {!n.read && <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#4F46E5]" />}
                  <div className={!n.read ? "" : "ml-5"}>
                    <p className="text-sm font-medium text-gray-900">{n.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{n.body}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
