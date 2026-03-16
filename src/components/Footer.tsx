import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">For Bookers</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/explore" className="text-sm text-gray-600 hover:text-gray-900">Explore Artists</Link></li>
              <li><Link href="/search?eventType=Wedding" className="text-sm text-gray-600 hover:text-gray-900">Wedding Musicians</Link></li>
              <li><Link href="/search?eventType=Corporate+Event" className="text-sm text-gray-600 hover:text-gray-900">Corporate Events</Link></li>
              <li><Link href="/planner" className="text-sm text-gray-600 hover:text-gray-900">Event Planner Tools</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">For Artists</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/signup" className="text-sm text-gray-600 hover:text-gray-900">List Your Act — Free</Link></li>
              <li><span className="text-sm text-gray-600">Pricing Guide</span></li>
              <li><span className="text-sm text-gray-600">Artist Communities</span></li>
              <li><span className="text-sm text-gray-600">Success Stories</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Company</h3>
            <ul className="mt-4 space-y-3">
              <li><span className="text-sm text-gray-600">About IOVIS</span></li>
              <li><span className="text-sm text-gray-600">Blog</span></li>
              <li><span className="text-sm text-gray-600">Careers</span></li>
              <li><span className="text-sm text-gray-600">Press</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Support</h3>
            <ul className="mt-4 space-y-3">
              <li><span className="text-sm text-gray-600">Help Center</span></li>
              <li><span className="text-sm text-gray-600">Safety</span></li>
              <li><span className="text-sm text-gray-600">Cancellation Policy</span></li>
              <li><span className="text-sm text-gray-600">Terms of Service</span></li>
              <li><span className="text-sm text-gray-600">Privacy Policy</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#4F46E5] text-xs font-bold text-white">IO</div>
            <span className="text-sm font-bold text-gray-900 tracking-tight">IOVIS</span>
            <span className="text-xs text-gray-400 ml-1">Live Music, Everywhere.</span>
          </div>
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} IOVIS Music. All rights reserved. Free for artists. Free for bookers. 20% commission on bookings only.</p>
        </div>
      </div>
    </footer>
  );
}
