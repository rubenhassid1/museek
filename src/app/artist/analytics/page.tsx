"use client";

import { useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

const dateRanges = ["This Week", "This Month", "This Quarter", "All Time"] as const;

const metrics = [
  { label: "Profile Views", value: 1247, change: 12, prefix: "" },
  { label: "Product Page Views", value: 892, change: 8, prefix: "" },
  { label: "Inquiries", value: 34, change: 22, prefix: "" },
  { label: "Bookings", value: 8, change: 15, prefix: "" },
  { label: "Revenue", value: 4200, change: 18, prefix: "$" },
];

const monthlyData = [
  { month: "Oct", views: 720, bookings: 4, revenue: 1800 },
  { month: "Nov", views: 850, bookings: 5, revenue: 2400 },
  { month: "Dec", views: 1100, bookings: 7, revenue: 3200 },
  { month: "Jan", views: 980, bookings: 6, revenue: 2800 },
  { month: "Feb", views: 1050, bookings: 7, revenue: 3600 },
  { month: "Mar", views: 1247, bookings: 8, revenue: 4200 },
];

const topLocations = [
  { name: "New York", percentage: 35 },
  { name: "Los Angeles", percentage: 20 },
  { name: "Chicago", percentage: 15 },
  { name: "Miami", percentage: 12 },
  { name: "Other", percentage: 18 },
];

const topEventTypes = [
  { name: "Wedding", percentage: 40 },
  { name: "Corporate", percentage: 30 },
  { name: "Birthday", percentage: 15 },
  { name: "Other", percentage: 15 },
];

const pricePointData = [
  { price: 250, bookings: 3, conversion: 5.2, recommendation: "Good entry point for new clients" },
  { price: 350, bookings: 12, conversion: 8.4, recommendation: "Your best converting price point" },
  { price: 425, bookings: 6, conversion: 4.1, recommendation: "Competitive for weekends" },
  { price: 500, bookings: 4, conversion: 3.8, recommendation: "Consider for premium events only" },
  { price: 650, bookings: 1, conversion: 1.2, recommendation: "May be too high for your market" },
];

export default function AnalyticsPage() {
  const [selectedRange, setSelectedRange] = useState<(typeof dateRanges)[number]>("This Month");

  const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue));
  const maxViews = Math.max(...monthlyData.map((d) => d.views));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="mt-1 text-sm text-gray-500">Track your performance and grow your business</p>
        </div>
        <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
          {dateRanges.map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                selectedRange === range
                  ? "bg-white text-[#4F46E5] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">{metric.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">
              {metric.prefix === "$" ? formatCurrency(metric.value) : metric.value.toLocaleString()}
            </p>
            <div className="mt-2 flex items-center gap-1">
              <svg
                className="h-4 w-4 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
              <span className="text-sm font-semibold text-[#10B981]">+{metric.change}%</span>
              <span className="text-xs text-gray-400">vs last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Performance Chart */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Monthly Performance</h2>
        <p className="mt-1 text-sm text-gray-500">Views, bookings, and revenue over the last 6 months</p>

        {/* Legend */}
        <div className="mt-4 flex gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#4F46E5]" />
            <span className="text-xs text-gray-600">Views</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#F59E0B]" />
            <span className="text-xs text-gray-600">Bookings</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#10B981]" />
            <span className="text-xs text-gray-600">Revenue</span>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="mt-6 flex items-end gap-4">
          {monthlyData.map((d) => (
            <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full items-end justify-center gap-1" style={{ height: 160 }}>
                {/* Views bar */}
                <div
                  className="w-4 rounded-t bg-[#4F46E5] transition-all"
                  style={{ height: `${(d.views / maxViews) * 140}px` }}
                  title={`${d.views} views`}
                />
                {/* Bookings bar */}
                <div
                  className="w-4 rounded-t bg-[#F59E0B] transition-all"
                  style={{ height: `${(d.bookings / 10) * 140}px` }}
                  title={`${d.bookings} bookings`}
                />
                {/* Revenue bar */}
                <div
                  className="w-4 rounded-t bg-[#10B981] transition-all"
                  style={{ height: `${(d.revenue / maxRevenue) * 140}px` }}
                  title={formatCurrency(d.revenue)}
                />
              </div>
              <span className="text-xs font-medium text-gray-500">{d.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Audience Demographics */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Top Locations */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Top Locations</h2>
          <div className="mt-4 space-y-3">
            {topLocations.map((loc) => (
              <div key={loc.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">{loc.name}</span>
                  <span className="text-gray-500">{loc.percentage}%</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-[#4F46E5] transition-all"
                    style={{ width: `${loc.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Event Types */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Top Event Types</h2>
          <div className="mt-4 space-y-3">
            {topEventTypes.map((evt) => (
              <div key={evt.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">{evt.name}</span>
                  <span className="text-gray-500">{evt.percentage}%</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-[#F59E0B] transition-all"
                    style={{ width: `${evt.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profile Views by User Type */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Profile Views by User Type</h2>
        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          {/* Donut */}
          <div className="relative h-40 w-40">
            <svg viewBox="0 0 36 36" className="h-40 w-40 -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="none"
                stroke="#4F46E5"
                strokeWidth="3"
                strokeDasharray="75 25"
                strokeDashoffset="0"
              />
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeDasharray="25 75"
                strokeDashoffset="-75"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-900">1,247</span>
              <span className="text-xs text-gray-500">Total</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-[#4F46E5]" />
              <span className="text-sm text-gray-700">Bookers: <span className="font-semibold">75%</span> (935 views)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-[#F59E0B]" />
              <span className="text-sm text-gray-700">Artists: <span className="font-semibold">25%</span> (312 views)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Conversion Funnel</h2>
        <p className="mt-1 text-sm text-gray-500">How visitors convert from profile views to bookings</p>

        <div className="mt-6 flex flex-col items-center gap-2">
          {/* Views */}
          <div className="flex w-full max-w-xl flex-col items-center">
            <div className="flex w-full items-center justify-center rounded-xl bg-[#4F46E5]/10 py-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#4F46E5]">892</p>
                <p className="text-sm font-medium text-gray-700">Product Page Views</p>
              </div>
            </div>
            <div className="flex items-center gap-2 py-2">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
              <span className="text-xs font-medium text-red-500">96.2% drop-off</span>
            </div>
          </div>

          {/* Inquiries */}
          <div className="flex w-full max-w-md flex-col items-center">
            <div className="flex w-full items-center justify-center rounded-xl bg-[#F59E0B]/10 py-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#F59E0B]">34</p>
                <p className="text-sm font-medium text-gray-700">Inquiries</p>
                <p className="text-xs text-gray-500">3.8% click-to-inquiry ratio</p>
              </div>
            </div>
            <div className="flex items-center gap-2 py-2">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
              <span className="text-xs font-medium text-red-500">76.5% drop-off</span>
            </div>
          </div>

          {/* Bookings */}
          <div className="flex w-full max-w-sm flex-col items-center">
            <div className="flex w-full items-center justify-center rounded-xl bg-[#10B981]/10 py-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#10B981]">8</p>
                <p className="text-sm font-medium text-gray-700">Confirmed Bookings</p>
                <p className="text-xs text-gray-500">23.5% inquiry-to-booking ratio</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price Point Analysis */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Price Point Analysis</h2>
        <p className="mt-1 text-sm text-gray-500">Understand which pricing drives the most bookings</p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 pr-4 font-semibold text-gray-900">Price Point</th>
                <th className="pb-3 pr-4 font-semibold text-gray-900">Bookings</th>
                <th className="pb-3 pr-4 font-semibold text-gray-900">Conversion Rate</th>
                <th className="pb-3 font-semibold text-gray-900">Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {pricePointData.map((row) => (
                <tr key={row.price} className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-gray-900">{formatCurrency(row.price)}</td>
                  <td className="py-3 pr-4 text-gray-700">{row.bookings}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        row.conversion >= 5
                          ? "bg-green-100 text-green-700"
                          : row.conversion >= 3
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {row.conversion}%
                    </span>
                  </td>
                  <td className="py-3 text-gray-600">{row.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Pricing Recommendations */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/5 p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#10B981]/20">
              <svg className="h-5 w-5 text-[#10B981]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Price Optimization</h3>
              <p className="mt-1 text-sm text-gray-700">
                Your <span className="font-semibold">{formatCurrency(350)}</span> shows convert{" "}
                <span className="font-semibold text-[#10B981]">2x better</span> than{" "}
                {formatCurrency(500)} shows. Consider offering more shows at this price point.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[#F59E0B]/30 bg-[#F59E0B]/5 p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/20">
              <svg className="h-5 w-5 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Market Insight</h3>
              <p className="mt-1 text-sm text-gray-700">
                Weekend bookings in your area average{" "}
                <span className="font-semibold text-[#F59E0B]">{formatCurrency(425)}</span> — you may
                be underpriced. Consider adjusting your weekend rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
