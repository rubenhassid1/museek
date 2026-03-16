"use client";

import { useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

// March 2026 starts on Sunday (day 0), has 31 days
const YEAR = 2026;
const MONTH = 2; // 0-indexed: March
const DAYS_IN_MONTH = 31;
const FIRST_DAY_OF_WEEK = 0; // Sunday

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarBooking {
  date: number;
  bookerName: string;
  eventType: string;
  time: string;
  showName: string;
}

const initialBookings: CalendarBooking[] = [
  { date: 7, bookerName: "Sarah Johnson", eventType: "Wedding", time: "4:00 PM", showName: "Jazz Cocktail Hour" },
  { date: 14, bookerName: "Michael Chen", eventType: "Corporate", time: "7:00 PM", showName: "Full Band Package" },
  { date: 21, bookerName: "Emma Davis", eventType: "Birthday", time: "8:00 PM", showName: "Jazz Cocktail Hour" },
  { date: 28, bookerName: "David Park", eventType: "Corporate", time: "6:30 PM", showName: "Acoustic Duo Set" },
];

const initialBlockedDates = [10, 11, 25];

const calendarOptions = [
  { id: "google", name: "Google Calendar" },
  { id: "apple", name: "Apple Calendar" },
  { id: "outlook", name: "Outlook" },
];

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(MONTH);
  const [currentYear, setCurrentYear] = useState(YEAR);
  const [blockedDates, setBlockedDates] = useState<number[]>(initialBlockedDates);
  const [selectedCalendar, setSelectedCalendar] = useState<string | null>(null);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const bookings = initialBookings;

  const monthName = new Date(currentYear, currentMonth).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Calculate grid
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  const toggleBlocked = (day: number) => {
    // Don't block days that have bookings
    if (bookings.some((b) => b.date === day)) return;
    setBlockedDates((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const getBookingForDay = (day: number) => bookings.find((b) => b.date === day);
  const isBlocked = (day: number) => blockedDates.includes(day);
  const isBooked = (day: number) => bookings.some((b) => b.date === day);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Calendar</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your availability and view upcoming bookings</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowConnectModal(!showConnectModal)}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
            </svg>
            Connect External Calendar
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Export to Calendar
          </button>
        </div>
      </div>

      {/* Connect Calendar Modal */}
      {showConnectModal && (
        <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-gray-900">Connect External Calendar</h3>
          <p className="mt-1 text-sm text-gray-500">Sync your availability with an external calendar</p>
          <div className="mt-4 space-y-2">
            {calendarOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${
                  selectedCalendar === opt.id
                    ? "border-[#4F46E5] bg-[#4F46E5]/5"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <input
                  type="radio"
                  name="calendar"
                  value={opt.id}
                  checked={selectedCalendar === opt.id}
                  onChange={() => setSelectedCalendar(opt.id)}
                  className="h-4 w-4 accent-[#4F46E5]"
                />
                <span className="text-sm font-medium text-gray-700">{opt.name}</span>
              </label>
            ))}
          </div>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setShowConnectModal(false)}
              className="rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4338CA]"
            >
              Connect
            </button>
            <button
              onClick={() => {
                setShowConnectModal(false);
                setSelectedCalendar(null);
              }}
              className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <span className="text-xs text-gray-600">Blocked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#4F46E5]" />
          <span className="text-xs text-gray-600">Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#10B981]" />
          <span className="text-xs text-gray-600">Available</span>
        </div>
        <span className="text-xs text-gray-400">Click a day to toggle blocked status</span>
      </div>

      {/* Month Navigation */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={goToPrevMonth}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <h2 className="text-lg font-semibold text-gray-900">{monthName}</h2>
        <button
          onClick={goToNextMonth}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
          {DAYS_OF_WEEK.map((day) => (
            <div key={day} className="py-3 text-center text-xs font-semibold uppercase text-gray-500">
              {day}
            </div>
          ))}
        </div>

        {/* Day Cells */}
        <div className="grid grid-cols-7">
          {Array.from({ length: totalCells }).map((_, i) => {
            const dayNum = i - firstDay + 1;
            const isValidDay = dayNum >= 1 && dayNum <= daysInMonth;
            const booking = isValidDay ? getBookingForDay(dayNum) : null;
            const blocked = isValidDay ? isBlocked(dayNum) : false;
            const booked = isValidDay ? isBooked(dayNum) : false;
            const available = isValidDay && !blocked && !booked;

            return (
              <div
                key={i}
                onClick={() => isValidDay && toggleBlocked(dayNum)}
                onMouseEnter={() => isValidDay ? setHoveredDay(dayNum) : null}
                onMouseLeave={() => setHoveredDay(null)}
                className={`relative min-h-[80px] border-b border-r border-gray-100 p-2 transition-colors ${
                  isValidDay ? "cursor-pointer hover:bg-gray-50" : ""
                } ${blocked ? "bg-red-50" : ""}`}
              >
                {isValidDay && (
                  <>
                    <span
                      className={`text-sm font-medium ${
                        blocked ? "text-red-600" : booked ? "text-[#4F46E5]" : "text-gray-900"
                      }`}
                    >
                      {dayNum}
                    </span>
                    {blocked && (
                      <div className="mt-1 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-600">
                        Blocked
                      </div>
                    )}
                    {booked && (
                      <div className="mt-1">
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 rounded-full bg-[#4F46E5]" />
                          <span className="truncate text-[10px] font-medium text-[#4F46E5]">
                            {booking?.bookerName}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-500">{booking?.eventType}</span>
                      </div>
                    )}
                    {available && (
                      <div className="mt-1 flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-[#10B981]" />
                      </div>
                    )}
                    {/* Tooltip on hover for booked days */}
                    {booked && hoveredDay === dayNum && booking && (
                      <div className="absolute left-1/2 top-full z-10 mt-1 w-48 -translate-x-1/2 rounded-lg border border-gray-200 bg-white p-3 text-xs shadow-lg">
                        <p className="font-semibold text-gray-900">{booking.showName}</p>
                        <p className="text-gray-600">{booking.bookerName}</p>
                        <p className="text-gray-500">{booking.eventType} at {booking.time}</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Bookings */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Upcoming Bookings</h2>
        <div className="mt-4 space-y-3">
          {bookings.map((booking) => (
            <div
              key={booking.date}
              className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F46E5]/10">
                  <span className="text-sm font-bold text-[#4F46E5]">
                    {booking.date}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{booking.showName}</p>
                  <p className="text-sm text-gray-500">
                    {booking.bookerName} &middot; {booking.eventType} &middot; {booking.time}
                  </p>
                </div>
              </div>
              <Link
                href="/artist/bookings"
                className="text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
