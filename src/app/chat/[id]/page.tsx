"use client";

import { use, useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import type { OfferObject } from "@/lib/types";

// ─── Mock Data ──────────────────────────────────────────────────

const CURRENT_USER_ID = "booker-1";

const mockOffer: OfferObject = {
  id: "offer-1",
  chatId: "1",
  artistId: "artist-vk",
  bookerId: "booker-1",
  price: 1600,
  date: "2026-03-21",
  time: "7:00 PM",
  duration: 3,
  location: "The Grand Ballroom, Mayfair",
  addOns: [
    { id: "ao-1", name: "Extra 30-min set", price: 250, description: "Additional half-hour performance" },
    { id: "ao-2", name: "Sound engineer", price: 150, description: "Professional sound engineer included" },
  ],
  customTerms: "Setup begins 1 hour before event. All equipment provided by artist.",
  status: "pending",
  createdAt: "2026-03-14T10:00:00Z",
  expiresAt: "2026-03-16T10:00:00Z",
};

interface MockMessage {
  id: string;
  senderId: string;
  senderRole: "artist" | "booker";
  content: string;
  timestamp: string;
  type: "text" | "offer" | "system";
  offer?: OfferObject;
}

const mockMessages: MockMessage[] = [
  {
    id: "m1",
    senderId: "booker-1",
    senderRole: "booker",
    content:
      "Hi! I'm interested in your Jazz Cocktail Hour show for our corporate gala on March 21st. Do you have availability?",
    timestamp: "2026-03-13T14:00:00Z",
    type: "text",
  },
  {
    id: "m2",
    senderId: "artist-vk",
    senderRole: "artist",
    content:
      "Hi Sarah! Thanks for reaching out. Yes, March 21st works for us. The Grand Ballroom is a lovely venue — we've played there before. Let me put together an offer for you.",
    timestamp: "2026-03-13T15:30:00Z",
    type: "text",
  },
  {
    id: "m3",
    senderId: "system",
    senderRole: "artist",
    content: "The Velvet Keys sent an offer",
    timestamp: "2026-03-14T10:00:00Z",
    type: "offer",
    offer: mockOffer,
  },
  {
    id: "m4",
    senderId: "booker-1",
    senderRole: "booker",
    content:
      "This looks great! I love that you've included the sound engineer. Quick question — can you also do background music during the cocktail reception before the main set?",
    timestamp: "2026-03-14T11:15:00Z",
    type: "text",
  },
  {
    id: "m5",
    senderId: "artist-vk",
    senderRole: "artist",
    content:
      "Absolutely! We can do a soft acoustic set during cocktails at no extra charge — we usually do 30-40 minutes of light jazz standards. Looking forward to it!",
    timestamp: "2026-03-14T12:00:00Z",
    type: "text",
  },
];

const chatMeta = {
  artistName: "The Velvet Keys",
  artistAvatar: "VK",
  showName: "Jazz Cocktail Hour",
};

// ─── Component ──────────────────────────────────────────────────

export default function ChatConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(mockMessages);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const msg: MockMessage = {
      id: `m${messages.length + 1}`,
      senderId: CURRENT_USER_ID,
      senderRole: "booker",
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      type: "text",
    };
    setMessages([...messages, msg]);
    setNewMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <Link
            href="/chat"
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <div className="w-10 h-10 rounded-full bg-[#4F46E5] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            {chatMeta.artistAvatar}
          </div>
          <div className="min-w-0">
            <h1 className="font-semibold text-gray-900 truncate">
              {chatMeta.artistName}
            </h1>
            <p className="text-xs text-gray-500 truncate">
              Re: {chatMeta.showName}
            </p>
          </div>
          {/* Chat ID for debugging */}
          <span className="hidden">{id}</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {messages.map((msg) => {
            // System / Offer messages
            if (msg.type === "offer" && msg.offer) {
              return (
                <div key={msg.id} className="flex justify-center">
                  <div className="w-full max-w-md bg-white border-2 border-[#4F46E5] rounded-xl shadow-sm overflow-hidden">
                    {/* Offer Header */}
                    <div className="bg-[#4F46E5] px-5 py-3">
                      <p className="text-white font-semibold text-sm">
                        Offer from {chatMeta.artistName}
                      </p>
                    </div>
                    {/* Offer Body */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Price</span>
                        <span className="text-xl font-bold text-gray-900">
                          {formatCurrency(msg.offer.price)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Date</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(msg.offer.date).toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Time</span>
                        <span className="text-sm font-medium text-gray-900">
                          {msg.offer.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Duration</span>
                        <span className="text-sm font-medium text-gray-900">
                          {msg.offer.duration} hours
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Location</span>
                        <span className="text-sm font-medium text-gray-900 text-right">
                          {msg.offer.location}
                        </span>
                      </div>

                      {/* Add-ons */}
                      {msg.offer.addOns.length > 0 && (
                        <div className="pt-2 border-t border-gray-100">
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                            Add-ons Included
                          </p>
                          {msg.offer.addOns.map((addon) => (
                            <div
                              key={addon.id}
                              className="flex items-center justify-between py-1"
                            >
                              <span className="text-sm text-gray-700">
                                {addon.name}
                              </span>
                              <span className="text-sm text-gray-500">
                                +{formatCurrency(addon.price)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Terms */}
                      {msg.offer.customTerms && (
                        <div className="pt-2 border-t border-gray-100">
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                            Terms
                          </p>
                          <p className="text-sm text-gray-600">
                            {msg.offer.customTerms}
                          </p>
                        </div>
                      )}

                      {/* Validity */}
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-xs text-amber-600 font-medium">
                          Valid for 48 hours
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 pt-2">
                        <button className="flex-1 py-2.5 bg-[#4F46E5] text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                          Accept Offer
                        </button>
                        <button className="flex-1 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                          Decline
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            if (msg.type === "system") {
              return (
                <div key={msg.id} className="flex justify-center">
                  <p className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                    {msg.content}
                  </p>
                </div>
              );
            }

            // Regular text messages
            const isSent = msg.senderId === CURRENT_USER_ID;
            return (
              <div
                key={msg.id}
                className={`flex ${isSent ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                    isSent
                      ? "bg-[#4F46E5] text-white rounded-br-md"
                      : "bg-gray-200 text-gray-900 rounded-bl-md"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <p
                    className={`text-[10px] mt-1 ${
                      isSent ? "text-indigo-200" : "text-gray-400"
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 sticky bottom-0">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-end gap-3">
            <button className="py-2 px-3 border border-[#4F46E5] text-[#4F46E5] text-xs font-medium rounded-lg hover:bg-indigo-50 transition-colors flex-shrink-0 mb-0.5">
              Make an Offer
            </button>
            <div className="flex-1 relative">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                rows={1}
                className="w-full resize-none border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!newMessage.trim()}
              className="p-2.5 bg-[#4F46E5] text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 mb-0.5"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
          <p className="text-[10px] text-gray-400 mt-2 text-center">
            All communication must stay on-platform.
          </p>
        </div>
      </div>
    </div>
  );
}
