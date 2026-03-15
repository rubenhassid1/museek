"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500 text-white font-bold text-lg">
            M
          </div>
          <span className="text-xl font-bold text-gray-900">museek</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/search"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Browse Musicians
          </Link>
          <Link
            href="/search?eventType=Wedding"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Weddings
          </Link>
          <Link
            href="/search?eventType=Corporate+Event"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Corporate
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
            List Your Act
          </button>
          <button className="rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600 transition-colors">
            Sign Up
          </button>
        </div>

        <button
          className="rounded-md p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              href="/search"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Browse Musicians
            </Link>
            <Link
              href="/search?eventType=Wedding"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Weddings
            </Link>
            <Link
              href="/search?eventType=Corporate+Event"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Corporate
            </Link>
            <hr className="my-1 border-gray-200" />
            <button className="rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-600 hover:bg-gray-100">
              List Your Act
            </button>
            <button className="rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
