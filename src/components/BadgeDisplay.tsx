import { Badge } from "@/lib/types";

const badgeConfig: Record<string, { color: string; bg: string }> = {
  early_supporter: { color: "text-purple-700", bg: "bg-purple-100" },
  bookings_5: { color: "text-blue-700", bg: "bg-blue-100" },
  bookings_10: { color: "text-blue-700", bg: "bg-blue-100" },
  bookings_25: { color: "text-amber-700", bg: "bg-amber-100" },
  bookings_50: { color: "text-amber-700", bg: "bg-amber-100" },
  verified: { color: "text-green-700", bg: "bg-green-100" },
  super_responsive: { color: "text-indigo-700", bg: "bg-indigo-100" },
  last_minute: { color: "text-rose-700", bg: "bg-rose-100" },
};

export default function BadgeDisplay({ badges, size = "sm" }: { badges: Badge[]; size?: "sm" | "md" }) {
  if (!badges.length) return null;
  const textSize = size === "sm" ? "text-[11px]" : "text-xs";
  return (
    <div className="flex flex-wrap gap-1.5">
      {badges.map((badge) => {
        const config = badgeConfig[badge.type] || { color: "text-gray-700", bg: "bg-gray-100" };
        return (
          <span key={badge.type} className={`inline-flex items-center gap-1 rounded-full ${config.bg} px-2 py-0.5 ${textSize} font-medium ${config.color}`}>
            <span>{badge.icon}</span>
            {badge.label}
          </span>
        );
      })}
    </div>
  );
}
