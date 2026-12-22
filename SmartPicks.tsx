import { Sparkles } from "lucide-react";
import type { Bus } from "@/data/buses";
import { recommendBuses } from "@/lib/recommendation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * AI Smart Picks: shows the top recommended buses with the reasons
 * behind each recommendation (rating, price, amenities, seats, duration).
 */
const SmartPicks = ({ buses }: { buses: Bus[] }) => {
  if (buses.length === 0) return null;

  const picks = recommendBuses(buses, 3);

  return (
    <Card className="mb-6 border-route-primary/30 bg-gradient-to-r from-blue-50 to-white">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-route-primary" />
          <h3 className="text-xl font-bold text-route-primary">
            AI Smart Picks for you
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {picks.map(({ bus, score, reasons }, index) => (
            <div
              key={bus.id}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <Badge>{index === 0 ? "Best match" : `#${index + 1}`}</Badge>
                <span className="text-sm font-semibold text-route-primary">
                  {score}/100
                </span>
              </div>
              <p className="font-bold">{bus.name}</p>
              <p className="text-sm text-gray-600">
                {bus.from} → {bus.to} · {bus.departureTime} · {bus.type}
              </p>
              <p className="text-sm font-medium mt-1">₹{bus.price}</p>
              <ul className="mt-2 space-y-1">
                {reasons.map((reason) => (
                  <li key={reason} className="text-xs text-gray-600">
                    ✓ {reason}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartPicks;
