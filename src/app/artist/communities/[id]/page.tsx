"use client";

import { useState, use } from "react";
import Link from "next/link";
import type { CommunityPost } from "@/lib/types";

const communityData = {
  id: "1",
  name: "Jazz London",
  type: "genre" as const,
  description:
    "London's premier community for jazz musicians. Share gig opportunities, discuss repertoire, and connect with fellow players across the capital.",
  memberCount: 482,
  icon: "🎷",
};

const mockPosts: CommunityPost[] = [
  {
    id: "post-1",
    authorId: "a-20",
    authorName: "Oliver Reed",
    authorAvatar: "OR",
    content:
      "Best jazz standards for cocktail hours? I've been playing a lot of Fly Me to the Moon and Autumn Leaves but looking to freshen up the setlist. What are your go-to tracks that always get a good reaction?",
    createdAt: "2026-03-14T16:30:00Z",
    likes: 12,
    replies: 8,
    type: "discussion",
  },
  {
    id: "post-2",
    authorId: "a-21",
    authorName: "IOVIS Team",
    authorAvatar: "IO",
    content:
      "IOVIS Jazz Showcase — March 28 at Blue Note London. We're hosting an exclusive showcase for IOVIS jazz artists! Perform a 15-minute set in front of top London bookers. Limited to 8 slots. DM to apply. Free entry for all community members.",
    createdAt: "2026-03-13T09:00:00Z",
    likes: 45,
    replies: 22,
    type: "announcement",
  },
  {
    id: "post-3",
    authorId: "a-22",
    authorName: "Nina Patel",
    authorAvatar: "NP",
    content:
      "Looking for a drummer for a weekly residency at The Vortex Jazz Club starting April. Every Thursday 8-11pm. Must be comfortable with bebop and modern jazz. Paid gig — details in replies.",
    createdAt: "2026-03-12T11:15:00Z",
    likes: 18,
    replies: 14,
    type: "collaboration",
    roleNeeded: "Drummer",
    genre: "Jazz",
    city: "London",
    date: "2026-04-02",
    isPaid: true,
    isFilled: false,
  },
  {
    id: "post-4",
    authorId: "a-23",
    authorName: "Daniel Kwame",
    authorAvatar: "DK",
    content:
      "Recommended PA systems for small venues? Playing a lot of intimate jazz gigs (50-80 people capacity) and my current setup is overkill. Looking for something portable but with good audio quality for acoustic instruments. Budget around 500 GBP.",
    createdAt: "2026-03-11T14:45:00Z",
    likes: 9,
    replies: 11,
    type: "discussion",
  },
];

const typeBadgeMap: Record<string, { bg: string; text: string; label: string }> = {
  discussion: { bg: "bg-blue-100", text: "text-blue-700", label: "Discussion" },
  announcement: { bg: "bg-purple-100", text: "text-purple-700", label: "Announcement" },
  collaboration: { bg: "bg-green-100", text: "text-green-700", label: "Collaboration" },
};

export default function CommunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [showNewPost, setShowNewPost] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const community = communityData;

  const toggleLike = (postId: string) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) {
        next.delete(postId);
      } else {
        next.add(postId);
      }
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        href="/artist/communities"
        className="inline-flex items-center gap-1 text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to Communities
      </Link>

      {/* Community Header */}
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <span className="text-4xl">{community.icon}</span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{community.name}</h1>
              <span className="inline-flex rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-purple-700">
                {community.type}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600">{community.description}</p>
            <p className="mt-2 text-xs text-gray-400">
              {community.memberCount.toLocaleString()} members
            </p>
          </div>
        </div>
      </div>

      {/* New Post Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => setShowNewPost(!showNewPost)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Post
        </button>
      </div>

      {/* New Post Form */}
      {showNewPost && (
        <div className="mt-4 rounded-2xl border border-[#4F46E5]/30 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900">Create a New Post</h3>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Post Type</label>
              <select className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20">
                <option value="discussion">Discussion</option>
                <option value="collaboration">Collaboration</option>
                <option value="announcement">Announcement</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                rows={4}
                placeholder="What's on your mind?"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div className="flex gap-3">
              <button className="rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]">
                Post
              </button>
              <button
                onClick={() => setShowNewPost(false)}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Community Feed */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900">Community Feed</h2>
        <div className="mt-4 space-y-4">
          {mockPosts.map((post) => {
            const badge = typeBadgeMap[post.type];
            const isLiked = likedPosts.has(post.id);
            return (
              <div
                key={post.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                {/* Post Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                        post.type === "announcement"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-[#4F46E5]/10 text-[#4F46E5]"
                      }`}
                    >
                      {post.authorAvatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{post.authorName}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${badge.bg} ${badge.text}`}
                  >
                    {badge.label}
                  </span>
                </div>

                {/* Post Content */}
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{post.content}</p>

                {/* Collaboration meta */}
                {post.type === "collaboration" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.roleNeeded && (
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">
                        Role: {post.roleNeeded}
                      </span>
                    )}
                    {post.date && (
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">
                        Date:{" "}
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    )}
                    {post.isPaid && (
                      <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                        Paid
                      </span>
                    )}
                  </div>
                )}

                {/* Post Actions */}
                <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-3">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                      isLiked ? "text-[#4F46E5]" : "text-gray-500 hover:text-[#4F46E5]"
                    }`}
                  >
                    <svg
                      className="h-4 w-4"
                      fill={isLiked ? "currentColor" : "none"}
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                      />
                    </svg>
                    {post.likes + (isLiked ? 1 : 0)}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#4F46E5]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"
                      />
                    </svg>
                    {post.replies} replies
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
