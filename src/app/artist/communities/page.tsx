"use client";

import { useState } from "react";
import Link from "next/link";
import type { Community, CommunityPost } from "@/lib/types";

const mockCommunities: Community[] = [
  {
    id: "1",
    name: "Jazz London",
    type: "genre",
    description: "London's premier jazz community for gigging musicians",
    memberCount: 482,
    icon: "🎷",
    posts: [],
  },
  {
    id: "2",
    name: "Electronic Producers UK",
    type: "genre",
    description: "Producers, DJs, and electronic musicians across the UK",
    memberCount: 1250,
    icon: "🎧",
    posts: [],
  },
  {
    id: "3",
    name: "Session Musicians",
    type: "instrument",
    description: "For hired guns and session players of all instruments",
    memberCount: 876,
    icon: "🎸",
    posts: [],
  },
  {
    id: "4",
    name: "IOVIS NYC Artists",
    type: "city",
    description: "Artists based in New York City and the tri-state area",
    memberCount: 634,
    icon: "🗽",
    posts: [],
  },
];

const collaborationPosts: CommunityPost[] = [
  {
    id: "collab-1",
    authorId: "a-10",
    authorName: "Marcus Bell",
    authorAvatar: "MB",
    content: "Looking For: Bassist for corporate gig next Friday in NYC",
    createdAt: "2026-03-14T10:00:00Z",
    likes: 5,
    replies: 3,
    type: "collaboration",
    roleNeeded: "Bassist",
    genre: "Jazz",
    city: "NYC",
    date: "2026-03-20",
    isPaid: true,
    isFilled: false,
  },
  {
    id: "collab-2",
    authorId: "a-11",
    authorName: "Ava Thompson",
    authorAvatar: "AT",
    content: "Need vocalist to record EP — 5 tracks, pop/soul style. Remote recording OK.",
    createdAt: "2026-03-13T14:30:00Z",
    likes: 12,
    replies: 7,
    type: "collaboration",
    roleNeeded: "Vocalist",
    genre: "Pop",
    city: "Remote",
    isPaid: false,
    isFilled: false,
  },
  {
    id: "collab-3",
    authorId: "a-12",
    authorName: "James O'Brien",
    authorAvatar: "JO",
    content: "Dep needed for wedding April 12 — acoustic folk set, 3 hours, Kent area.",
    createdAt: "2026-03-12T09:15:00Z",
    likes: 3,
    replies: 8,
    type: "collaboration",
    roleNeeded: "Multi-instrumentalist",
    genre: "Folk",
    city: "Kent",
    date: "2026-04-12",
    isPaid: true,
    isFilled: true,
  },
];

const filterPills = ["All", "By Role", "By Genre", "Paid Only"] as const;

const typeBadgeColors: Record<string, string> = {
  genre: "bg-purple-100 text-purple-700",
  city: "bg-blue-100 text-blue-700",
  instrument: "bg-orange-100 text-orange-700",
};

export default function CommunitiesPage() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof filterPills)[number]>("All");
  const [showPostForm, setShowPostForm] = useState(false);

  const filteredPosts = collaborationPosts.filter((post) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Paid Only") return post.isPaid;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Artist Community</h1>
        <p className="mt-1 text-sm text-gray-500">Connect, collaborate, and grow with fellow musicians</p>
      </div>

      {/* Warning Banner */}
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/20">
            <svg className="h-4 w-4 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-amber-800">
            This space is exclusively for artists. Bookers cannot see or access any content here.
          </p>
        </div>
      </div>

      {/* My Communities */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">My Communities</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mockCommunities.map((community) => (
            <div
              key={community.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{community.icon}</span>
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                    typeBadgeColors[community.type]
                  }`}
                >
                  {community.type}
                </span>
              </div>
              <h3 className="mt-3 font-semibold text-gray-900">{community.name}</h3>
              <p className="mt-1 text-xs text-gray-500">{community.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  {community.memberCount.toLocaleString()} members
                </span>
                <Link
                  href={`/artist/communities/${community.id}`}
                  className="rounded-lg bg-[#4F46E5]/10 px-3 py-1.5 text-xs font-semibold text-[#4F46E5] transition-colors hover:bg-[#4F46E5]/20"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collaboration Board */}
      <div className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Collaboration Board</h2>
            <p className="mt-1 text-sm text-gray-500">Find and post collaboration opportunities</p>
          </div>
          <button
            onClick={() => setShowPostForm(!showPostForm)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Post a Request
          </button>
        </div>

        {/* Post Form */}
        {showPostForm && (
          <div className="mt-4 rounded-2xl border border-[#4F46E5]/30 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900">Post a Collaboration Request</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">Role Needed</label>
                <input
                  type="text"
                  placeholder="e.g. Drummer, Vocalist"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Genre</label>
                <input
                  type="text"
                  placeholder="e.g. Jazz, Pop, Rock"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe what you're looking for..."
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <input type="checkbox" className="h-4 w-4 accent-[#4F46E5]" />
                  This is a paid opportunity
                </label>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]">
                Post Request
              </button>
              <button
                onClick={() => setShowPostForm(false)}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {filterPills.map((pill) => (
            <button
              key={pill}
              onClick={() => setSelectedFilter(pill)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedFilter === pill
                  ? "bg-[#4F46E5] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Collaboration Posts */}
        <div className="mt-4 space-y-3">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className={`rounded-2xl border bg-white p-5 shadow-sm ${
                post.isFilled ? "border-gray-200 opacity-60" : "border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5]/10 text-sm font-bold text-[#4F46E5]">
                    {post.authorAvatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{post.authorName}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {post.isPaid && (
                    <span className="inline-flex rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                      Paid
                    </span>
                  )}
                  {!post.isPaid && (
                    <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                      Unpaid
                    </span>
                  )}
                  {post.isFilled && (
                    <span className="inline-flex rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-600">
                      FILLED
                    </span>
                  )}
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-700">{post.content}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                {post.roleNeeded && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5">Role: {post.roleNeeded}</span>
                )}
                {post.genre && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5">Genre: {post.genre}</span>
                )}
                {post.city && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5">{post.city}</span>
                )}
                {post.date && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5">
                    Date: {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>{post.likes} likes</span>
                  <span>{post.replies} replies</span>
                </div>
                {!post.isFilled && (
                  <button className="rounded-lg bg-[#4F46E5]/10 px-4 py-1.5 text-xs font-semibold text-[#4F46E5] transition-colors hover:bg-[#4F46E5]/20">
                    Respond
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DM Note */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-center">
        <p className="text-sm text-gray-600">
          Direct messaging between artists available — separate from booker chat.{" "}
          <Link href="/artist/chat" className="font-medium text-[#4F46E5] hover:text-[#4338CA]">
            Open Messages
          </Link>
        </p>
      </div>
    </div>
  );
}
