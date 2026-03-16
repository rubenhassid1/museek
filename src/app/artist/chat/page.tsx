"use client";

import { useState } from "react";
import Link from "next/link";
import type { Chat } from "@/lib/types";

const mockChats: Chat[] = [
  {
    id: "chat-1",
    artistId: "artist-1",
    bookerId: "booker-1",
    artistName: "You",
    artistAvatar: "ME",
    bookerName: "Sarah Johnson",
    bookerAvatar: "SJ",
    showId: "show-1",
    showName: "Jazz Cocktail Hour",
    lastMessage: "That sounds perfect! Can we confirm for March 28th?",
    lastMessageTime: "2026-03-15T14:30:00Z",
    unreadCount: 2,
    messages: [],
  },
  {
    id: "chat-2",
    artistId: "artist-1",
    bookerId: "booker-2",
    artistName: "You",
    artistAvatar: "ME",
    bookerName: "Michael Chen",
    bookerAvatar: "MC",
    showId: "show-2",
    showName: "Full Band Package",
    lastMessage: "I've sent over the updated offer with the add-ons included.",
    lastMessageTime: "2026-03-14T18:15:00Z",
    unreadCount: 0,
    messages: [],
  },
  {
    id: "chat-3",
    artistId: "artist-1",
    bookerId: "booker-3",
    artistName: "You",
    artistAvatar: "ME",
    bookerName: "Emma Davis",
    bookerAvatar: "ED",
    showName: "Acoustic Duo Set",
    lastMessage: "Would you be available for an outdoor birthday party in April?",
    lastMessageTime: "2026-03-13T09:45:00Z",
    unreadCount: 1,
    messages: [],
  },
];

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

export default function ArtistChatPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = mockChats.filter(
    (chat) =>
      chat.bookerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (chat.showName && chat.showName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <p className="mt-1 text-sm text-gray-500">Chat with bookers about upcoming events and offers</p>
      </div>

      {/* Search */}
      <div className="mt-6">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="mt-6 space-y-2">
        {filteredChats.map((chat) => (
          <Link
            key={chat.id}
            href={`/artist/chat/${chat.id}`}
            className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors hover:bg-gray-50 ${
              chat.unreadCount > 0
                ? "border-[#4F46E5]/20 bg-[#4F46E5]/5"
                : "border-gray-200 bg-white"
            }`}
          >
            {/* Avatar */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4F46E5]/10 text-sm font-bold text-[#4F46E5]">
              {chat.bookerAvatar}
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-semibold ${chat.unreadCount > 0 ? "text-gray-900" : "text-gray-700"}`}>
                  {chat.bookerName}
                </h3>
                <span className="text-xs text-gray-400">{getRelativeTime(chat.lastMessageTime)}</span>
              </div>
              {chat.showName && (
                <p className="text-xs text-[#4F46E5]">{chat.showName}</p>
              )}
              <p className={`mt-0.5 truncate text-sm ${chat.unreadCount > 0 ? "font-medium text-gray-900" : "text-gray-500"}`}>
                {chat.lastMessage}
              </p>
            </div>

            {/* Unread badge */}
            {chat.unreadCount > 0 && (
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-[10px] font-bold text-white">
                {chat.unreadCount}
              </div>
            )}
          </Link>
        ))}

        {filteredChats.length === 0 && (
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
                d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
              />
            </svg>
            <p className="mt-4 text-sm text-gray-500">No conversations found</p>
          </div>
        )}
      </div>
    </div>
  );
}
