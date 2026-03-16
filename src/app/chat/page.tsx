"use client";

import Link from "next/link";

// ─── Mock Data ──────────────────────────────────────────────────

const mockChats = [
  {
    id: "1",
    otherPartyName: "The Velvet Keys",
    otherPartyAvatar: "VK",
    lastMessage: "Looking forward to the event! I'll arrive at 6pm for setup.",
    lastTime: "2h ago",
    unreadCount: 2,
    showName: "Jazz Cocktail Hour",
  },
  {
    id: "2",
    otherPartyName: "Luna Jazz Quartet",
    otherPartyAvatar: "LJ",
    lastMessage: "I've sent you an updated offer with the extra set included.",
    lastTime: "1d ago",
    unreadCount: 0,
    showName: "Evening Jazz Experience",
  },
  {
    id: "3",
    otherPartyName: "Marcus Cole Band",
    otherPartyAvatar: "MC",
    lastMessage: "Could you confirm the venue address and load-in time?",
    lastTime: "3d ago",
    unreadCount: 1,
    showName: "Party Funk Package",
  },
];

// ─── Component ──────────────────────────────────────────────────

export default function ChatListPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="mt-1 text-sm text-gray-500">
            All communication stays on-platform for your protection.
          </p>
        </div>

        {/* Chat List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
          {mockChats.map((chat) => (
            <Link
              key={chat.id}
              href={`/chat/${chat.id}`}
              className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#4F46E5] flex items-center justify-center text-white font-semibold text-sm">
                  {chat.otherPartyAvatar}
                </div>
                {chat.unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {chat.unreadCount}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-sm font-semibold truncate ${
                      chat.unreadCount > 0 ? "text-gray-900" : "text-gray-700"
                    }`}
                  >
                    {chat.otherPartyName}
                  </h3>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                    {chat.lastTime}
                  </span>
                </div>
                <p className="text-xs text-[#4F46E5] font-medium mt-0.5">
                  Re: {chat.showName}
                </p>
                <p
                  className={`text-sm mt-1 truncate ${
                    chat.unreadCount > 0
                      ? "text-gray-900 font-medium"
                      : "text-gray-500"
                  }`}
                >
                  {chat.lastMessage}
                </p>
              </div>

              {/* Chevron */}
              <svg
                className="w-5 h-5 text-gray-300 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ))}
        </div>

        {mockChats.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            No conversations yet. Start by booking an artist!
          </div>
        )}
      </div>
    </div>
  );
}
