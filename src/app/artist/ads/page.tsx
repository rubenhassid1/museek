"use client";

import { useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import type { Ad, Boost } from "@/lib/types";

const mockAds: Ad[] = [
  {
    id: "ad-1",
    showId: "show-1",
    showName: "Jazz Cocktail Hour",
    budget: 200,
    spent: 142,
    clicks: 284,
    costPerClick: 0.5,
    status: "active",
    startDate: "2026-03-01",
    endDate: "2026-03-31",
  },
  {
    id: "ad-2",
    showId: "show-2",
    showName: "Wedding Reception Band",
    budget: 150,
    spent: 150,
    clicks: 300,
    costPerClick: 0.5,
    status: "ended",
    startDate: "2026-02-01",
    endDate: "2026-02-28",
  },
];

const mockBoosts: Boost[] = [
  {
    id: "boost-1",
    showId: "show-1",
    showName: "Jazz Cocktail Hour",
    startDate: "2026-03-13",
    endDate: "2026-03-16",
    status: "active",
    impressions: 1240,
  },
];

const mockShows = [
  { id: "show-1", name: "Jazz Cocktail Hour" },
  { id: "show-2", name: "Wedding Reception Band" },
  { id: "show-3", name: "Corporate Event Package" },
];

export default function AdsPage() {
  const [ads, setAds] = useState<Ad[]>(mockAds);
  const [boosts, setBoosts] = useState<Boost[]>(mockBoosts);
  const [showCreateAd, setShowCreateAd] = useState(false);
  const [showPurchaseBoost, setShowPurchaseBoost] = useState(false);

  // Create Ad form state
  const [adForm, setAdForm] = useState({
    showId: "",
    dailyBudget: 10,
    duration: 7,
  });

  const totalSpent = ads.reduce((sum, ad) => sum + ad.spent, 0);
  const totalClicks = ads.reduce((sum, ad) => sum + ad.clicks, 0);
  const avgCPC = totalClicks > 0 ? totalSpent / totalClicks : 0;
  const topAd = ads.reduce((best, ad) => (ad.clicks > best.clicks ? ad : best), ads[0]);

  const handleCreateAd = () => {
    if (!adForm.showId) return;
    const selectedShow = mockShows.find((s) => s.id === adForm.showId);
    const newAd: Ad = {
      id: `ad-${Date.now()}`,
      showId: adForm.showId,
      showName: selectedShow?.name || "",
      budget: adForm.dailyBudget * adForm.duration,
      spent: 0,
      clicks: 0,
      costPerClick: 0.5,
      status: "active",
      startDate: "2026-03-15",
      endDate: new Date(
        new Date("2026-03-15").getTime() + adForm.duration * 86400000
      )
        .toISOString()
        .split("T")[0],
    };
    setAds([newAd, ...ads]);
    setShowCreateAd(false);
    setAdForm({ showId: "", dailyBudget: 10, duration: 7 });
  };

  const handlePurchaseBoost = () => {
    const newBoost: Boost = {
      id: `boost-${Date.now()}`,
      showId: "show-2",
      showName: "Wedding Reception Band",
      startDate: "2026-03-15",
      endDate: "2026-03-18",
      status: "active",
      impressions: 0,
    };
    setBoosts([newBoost, ...boosts]);
    setShowPurchaseBoost(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ads &amp; Boosts</h1>
          <p className="mt-1 text-sm text-gray-500">Promote your shows and reach more bookers</p>
        </div>
        <button
          onClick={() => setShowCreateAd(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create New Ad
        </button>
      </div>

      {/* Explanation Banner */}
      <div className="mt-6 rounded-2xl border border-[#4F46E5]/20 bg-[#4F46E5]/5 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4F46E5]/20">
            <svg className="h-5 w-5 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">How Ads &amp; Boosts Work</h3>
            <p className="mt-1 text-sm text-gray-600">
              Promote your shows to appear higher in search results and on the Explore page. You only
              pay per click (CPC), so your budget goes directly toward real engagement. Boosts give a
              quick 72-hour visibility surge.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Ad Spend</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{formatCurrency(totalSpent)}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Clicks</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{totalClicks.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Average CPC</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">${avgCPC.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Top Performing Ad</p>
          <p className="mt-2 text-lg font-bold text-gray-900">{topAd?.showName}</p>
          <p className="text-sm text-gray-500">{topAd?.clicks} clicks</p>
        </div>
      </div>

      {/* Self-Serve Ads Section */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold text-gray-900">Self-Serve Ads</h2>
        <p className="mt-1 text-sm text-gray-500">Manage your active and past ad campaigns</p>

        {/* Create Ad Form */}
        {showCreateAd && (
          <div className="mt-4 rounded-2xl border border-[#4F46E5]/30 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900">Create a New Ad</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Select a Show</label>
                <select
                  value={adForm.showId}
                  onChange={(e) => setAdForm({ ...adForm, showId: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                >
                  <option value="">Choose a show...</option>
                  {mockShows.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Daily Budget: {formatCurrency(adForm.dailyBudget)}
                </label>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={adForm.dailyBudget}
                  onChange={(e) => setAdForm({ ...adForm, dailyBudget: Number(e.target.value) })}
                  className="mt-3 w-full accent-[#4F46E5]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Duration (days)</label>
                <select
                  value={adForm.duration}
                  onChange={(e) => setAdForm({ ...adForm, duration: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                >
                  <option value={3}>3 days</option>
                  <option value={7}>7 days</option>
                  <option value={14}>14 days</option>
                  <option value={30}>30 days</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Preview</label>
                <div className="mt-1 rounded-lg bg-gray-50 px-3 py-2.5 text-sm text-gray-700">
                  <p>CPC: <span className="font-semibold">$0.50</span></p>
                  <p>Total Budget: <span className="font-semibold">{formatCurrency(adForm.dailyBudget * adForm.duration)}</span></p>
                  <p>Est. Clicks: <span className="font-semibold">{(adForm.dailyBudget * adForm.duration) / 0.5}</span></p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleCreateAd}
                className="rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
              >
                Launch Ad
              </button>
              <button
                onClick={() => setShowCreateAd(false)}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Ads Table */}
        <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 font-semibold text-gray-900">Show</th>
                <th className="px-6 py-3 font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 font-semibold text-gray-900">Budget</th>
                <th className="px-6 py-3 font-semibold text-gray-900">Spent</th>
                <th className="px-6 py-3 font-semibold text-gray-900">Clicks</th>
                <th className="px-6 py-3 font-semibold text-gray-900">CPC</th>
                <th className="px-6 py-3 font-semibold text-gray-900">Dates</th>
              </tr>
            </thead>
            <tbody>
              {ads.map((ad) => (
                <tr key={ad.id} className="border-b border-gray-100">
                  <td className="px-6 py-4 font-medium text-gray-900">{ad.showName}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        ad.status === "active"
                          ? "bg-green-100 text-green-700"
                          : ad.status === "paused"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{formatCurrency(ad.budget)}</td>
                  <td className="px-6 py-4 text-gray-700">{formatCurrency(ad.spent)}</td>
                  <td className="px-6 py-4 text-gray-700">{ad.clicks}</td>
                  <td className="px-6 py-4 text-gray-700">${ad.costPerClick.toFixed(2)}</td>
                  <td className="px-6 py-4 text-gray-500 text-xs">
                    {ad.startDate} — {ad.endDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Boosts Section */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold text-gray-900">Boosts</h2>
        <p className="mt-1 text-sm text-gray-500">Give any show a quick visibility surge</p>

        {/* Boost explanation card */}
        <div className="mt-4 rounded-2xl border border-[#F59E0B]/30 bg-[#F59E0B]/5 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/20">
              <svg className="h-5 w-5 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Boost a Show</h3>
              <p className="mt-1 text-sm text-gray-600">
                Give any show a 72-hour visibility boost. Equivalent to a mini ad campaign. Your
                show will appear prominently in search results and on the Explore page.
              </p>
            </div>
          </div>
        </div>

        {/* Boost Cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boosts.map((boost) => (
            <div
              key={boost.id}
              className={`rounded-2xl border p-5 shadow-sm ${
                boost.status === "active"
                  ? "border-[#F59E0B]/30 bg-white"
                  : "border-gray-200 bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{boost.showName}</h3>
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    boost.status === "active"
                      ? "bg-[#F59E0B]/20 text-[#F59E0B]"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {boost.status === "active" ? "Active 48h remaining" : "Ended"}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
                <span>
                  <span className="font-semibold text-gray-900">{boost.impressions.toLocaleString()}</span>{" "}
                  impressions
                </span>
              </div>
              <div className="mt-1 text-xs text-gray-400">
                {boost.startDate} — {boost.endDate}
              </div>
            </div>
          ))}
        </div>

        {/* Purchase Boost */}
        {showPurchaseBoost ? (
          <div className="mt-4 rounded-2xl border border-[#F59E0B]/30 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900">Purchase a Boost</h3>
            <p className="mt-1 text-sm text-gray-500">Select a show to boost for 72 hours</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">Select a Show</label>
                <select className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20">
                  {mockShows.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col justify-end">
                <div className="rounded-lg bg-gray-50 px-3 py-2.5 text-sm">
                  <p className="text-gray-600">72-hour boost</p>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(25)}</p>
                  <p className="text-xs text-gray-500">One-time payment</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={handlePurchaseBoost}
                className="rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D97706]"
              >
                Purchase Boost — {formatCurrency(25)}
              </button>
              <button
                onClick={() => setShowPurchaseBoost(false)}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowPurchaseBoost(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-[#F59E0B]/50 px-5 py-3 text-sm font-semibold text-[#F59E0B] transition-colors hover:border-[#F59E0B] hover:bg-[#F59E0B]/5"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            Purchase Boost
          </button>
        )}
      </div>
    </div>
  );
}
