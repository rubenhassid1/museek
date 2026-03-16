"use client";

import { useState, useRef, useEffect, use } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import type { Message, OfferObject } from "@/lib/types";

const chatMeta = {
  id: "chat-1",
  bookerName: "Sarah Johnson",
  bookerAvatar: "SJ",
  showName: "Jazz Cocktail Hour",
};

const initialMessages: Message[] = [
  {
    id: "m-1",
    senderId: "booker-1",
    senderRole: "booker",
    content: "Hi! I saw your Jazz Cocktail Hour show and I think it would be perfect for my wedding reception.",
    timestamp: "2026-03-14T10:00:00Z",
    type: "text",
  },
  {
    id: "m-2",
    senderId: "artist-1",
    senderRole: "artist",
    content: "Thank you for reaching out! I'd love to hear more about your event. When is the date and what venue are you thinking?",
    timestamp: "2026-03-14T10:15:00Z",
    type: "text",
  },
  {
    id: "m-3",
    senderId: "booker-1",
    senderRole: "booker",
    content: "It's March 28th at The Grand Ballroom in Manhattan. We're expecting about 120 guests. The cocktail hour is from 5-6:30 PM.",
    timestamp: "2026-03-14T10:30:00Z",
    type: "text",
  },
  {
    id: "m-4",
    senderId: "artist-1",
    senderRole: "artist",
    content: "That sounds wonderful! I have that date available. Let me put together a custom offer for you.",
    timestamp: "2026-03-14T11:00:00Z",
    type: "text",
  },
  {
    id: "m-5",
    senderId: "booker-1",
    senderRole: "booker",
    content: "That sounds perfect! Can we confirm for March 28th?",
    timestamp: "2026-03-15T14:30:00Z",
    type: "text",
  },
];

export default function ArtistChatConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [offerForm, setOfferForm] = useState({
    price: 400,
    date: "2026-03-28",
    time: "17:00",
    duration: 1.5,
    location: "The Grand Ballroom, Manhattan",
    addOns: "",
    customTerms: "",
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const msg: Message = {
      id: `m-${Date.now()}`,
      senderId: "artist-1",
      senderRole: "artist",
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: "text",
    };
    setMessages([...messages, msg]);
    setNewMessage("");
  };

  const handleSendOffer = () => {
    const offer: OfferObject = {
      id: `offer-${Date.now()}`,
      chatId: id,
      artistId: "artist-1",
      bookerId: "booker-1",
      price: offerForm.price,
      date: offerForm.date,
      time: offerForm.time,
      duration: offerForm.duration,
      location: offerForm.location,
      addOns: offerForm.addOns
        ? offerForm.addOns.split(",").map((a, i) => ({
            id: `addon-${i}`,
            name: a.trim(),
            price: 0,
            description: "",
          }))
        : [],
      customTerms: offerForm.customTerms,
      status: "pending",
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
    };

    const offerMessage: Message = {
      id: `m-${Date.now()}`,
      senderId: "artist-1",
      senderRole: "artist",
      content: "I've sent you a custom offer:",
      timestamp: new Date().toISOString(),
      type: "offer",
      offer,
    };

    setMessages([...messages, offerMessage]);
    setShowOfferForm(false);
    setOfferForm({
      price: 400,
      date: "2026-03-28",
      time: "17:00",
      duration: 1.5,
      location: "The Grand Ballroom, Manhattan",
      addOns: "",
      customTerms: "",
    });
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Chat Header */}
      <div className="border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/artist/chat"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5]/10 text-sm font-bold text-[#4F46E5]">
            {chatMeta.bookerAvatar}
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-900">{chatMeta.bookerName}</h2>
            <p className="text-xs text-[#4F46E5]">{chatMeta.showName}</p>
          </div>
          <button
            onClick={() => setShowOfferForm(!showOfferForm)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
            </svg>
            Create Offer
          </button>
        </div>
      </div>

      {/* Offer Form */}
      {showOfferForm && (
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-4 sm:px-6">
          <h3 className="font-semibold text-gray-900">Create Custom Offer</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-gray-600">Price</label>
              <div className="relative mt-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">$</span>
                <input
                  type="number"
                  value={offerForm.price}
                  onChange={(e) => setOfferForm({ ...offerForm, price: Number(e.target.value) })}
                  className="w-full rounded-lg border border-gray-300 py-2 pl-7 pr-3 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Date</label>
              <input
                type="date"
                value={offerForm.date}
                onChange={(e) => setOfferForm({ ...offerForm, date: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Time</label>
              <input
                type="time"
                value={offerForm.time}
                onChange={(e) => setOfferForm({ ...offerForm, time: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Duration (hours)</label>
              <input
                type="number"
                step={0.5}
                value={offerForm.duration}
                onChange={(e) => setOfferForm({ ...offerForm, duration: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Location</label>
              <input
                type="text"
                value={offerForm.location}
                onChange={(e) => setOfferForm({ ...offerForm, location: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Add-ons (comma separated)</label>
              <input
                type="text"
                placeholder="e.g. Sound system, Extra set"
                value={offerForm.addOns}
                onChange={(e) => setOfferForm({ ...offerForm, addOns: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-medium text-gray-600">Custom Terms</label>
              <textarea
                rows={2}
                placeholder="Any special terms or conditions..."
                value={offerForm.customTerms}
                onChange={(e) => setOfferForm({ ...offerForm, customTerms: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
          </div>
          <div className="mt-3 flex gap-3">
            <button
              onClick={handleSendOffer}
              className="rounded-xl bg-[#4F46E5] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4338CA]"
            >
              Send Offer
            </button>
            <button
              onClick={() => setShowOfferForm(false)}
              className="rounded-xl border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-gray-50 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.map((msg) => {
            const isArtist = msg.senderRole === "artist";
            return (
              <div key={msg.id} className={`flex ${isArtist ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] ${isArtist ? "items-end" : "items-start"}`}>
                  {/* Text bubble */}
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-sm ${
                      isArtist
                        ? "bg-[#4F46E5] text-white"
                        : "border border-gray-200 bg-white text-gray-900"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Offer card */}
                  {msg.type === "offer" && msg.offer && (
                    <div className="mt-2 rounded-2xl border border-[#4F46E5]/30 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-2">
                        <svg className="h-5 w-5 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                        <span className="text-sm font-semibold text-[#4F46E5]">Custom Offer</span>
                        <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
                          Pending
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-gray-500">Price</span>
                          <p className="font-semibold text-gray-900">{formatCurrency(msg.offer.price)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Date</span>
                          <p className="font-semibold text-gray-900">
                            {new Date(msg.offer.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">Time</span>
                          <p className="font-semibold text-gray-900">{msg.offer.time}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Duration</span>
                          <p className="font-semibold text-gray-900">{msg.offer.duration}h</p>
                        </div>
                        <div className="col-span-2">
                          <span className="text-gray-500">Location</span>
                          <p className="font-semibold text-gray-900">{msg.offer.location}</p>
                        </div>
                        {msg.offer.addOns.length > 0 && (
                          <div className="col-span-2">
                            <span className="text-gray-500">Add-ons</span>
                            <p className="font-semibold text-gray-900">
                              {msg.offer.addOns.map((a) => a.name).join(", ")}
                            </p>
                          </div>
                        )}
                        {msg.offer.customTerms && (
                          <div className="col-span-2">
                            <span className="text-gray-500">Terms</span>
                            <p className="font-semibold text-gray-900">{msg.offer.customTerms}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Timestamp */}
                  <p className={`mt-1 text-[10px] text-gray-400 ${isArtist ? "text-right" : "text-left"}`}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
        <form onSubmit={handleSendMessage} className="flex items-center gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white transition-colors hover:bg-[#4338CA] disabled:opacity-40"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
              />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
