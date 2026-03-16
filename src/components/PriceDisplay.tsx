import { formatCurrency } from "@/lib/utils";

export default function PriceDisplay({
  price,
  showCommission = false,
  duration,
}: {
  price: number;
  showCommission?: boolean;
  duration?: number;
}) {
  const commission = price * 0.2;
  const artistPayout = price - commission;

  return (
    <div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-gray-900">{formatCurrency(price)}</span>
        {duration && <span className="text-gray-500">/ {duration}h set</span>}
      </div>
      {showCommission && (
        <div className="mt-2 rounded-lg bg-gray-50 p-3 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Booker pays</span>
            <span className="font-medium text-gray-900">{formatCurrency(price)}</span>
          </div>
          <div className="mt-1 flex justify-between text-gray-600">
            <span>IOVIS commission (20%)</span>
            <span className="text-red-500">-{formatCurrency(commission)}</span>
          </div>
          <div className="mt-1 flex justify-between border-t border-gray-200 pt-1">
            <span className="font-semibold text-gray-900">You receive</span>
            <span className="font-semibold text-green-600">{formatCurrency(artistPayout)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
