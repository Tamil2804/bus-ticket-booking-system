import type { Bus } from "@/data/buses";

/**
 * Smart bus recommendation (explainable scoring).
 *
 * This is a lightweight AI-style recommender: it scores every bus on
 * rating, price value, amenities, seat availability, and journey
 * duration, then ranks them. Every recommendation also returns the
 * reasons behind its score, so the UI can explain "why this bus".
 */

export interface ScoredBus {
  bus: Bus;
  score: number; // 0 - 100
  reasons: string[];
}

function journeyMinutes(bus: Bus): number {
  const [dh, dm] = bus.departureTime.split(":").map(Number);
  const [ah, am] = bus.arrivalTime.split(":").map(Number);
  let minutes = ah * 60 + am - (dh * 60 + dm);
  if (minutes <= 0) minutes += 24 * 60; // overnight journey
  return minutes;
}

export function scoreBus(bus: Bus, allBuses: Bus[]): ScoredBus {
  const reasons: string[] = [];
  let score = 0;

  // 1. Rating (max 35 points)
  const ratingScore = (bus.rating / 5) * 35;
  score += ratingScore;
  if (bus.rating >= 4.5) reasons.push(`Top rated (${bus.rating}★)`);
  else if (bus.rating >= 4.0) reasons.push(`Well rated (${bus.rating}★)`);

  // 2. Price value compared with the other buses (max 25 points)
  const prices = allBuses.map((b) => b.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceScore =
    maxPrice === minPrice
      ? 25
      : ((maxPrice - bus.price) / (maxPrice - minPrice)) * 25;
  score += priceScore;
  if (bus.price === minPrice) reasons.push("Lowest price");
  else if (priceScore >= 18) reasons.push("Great value for money");

  // 3. Amenities (max 15 points)
  const amenityScore = Math.min(bus.amenities.length, 6) * 2.5;
  score += amenityScore;
  if (bus.amenities.length >= 4)
    reasons.push(`${bus.amenities.length} amenities included`);

  // 4. Seat availability (max 15 points)
  const seatRatio = bus.seats.available / bus.seats.total;
  score += seatRatio * 15;
  if (seatRatio >= 0.5) reasons.push("Plenty of seats available");
  else if (bus.seats.available <= 10)
    reasons.push(`Only ${bus.seats.available} seats left`);

  // 5. Shorter journey (max 10 points)
  const durations = allBuses.map(journeyMinutes);
  const minDuration = Math.min(...durations);
  const maxDuration = Math.max(...durations);
  const duration = journeyMinutes(bus);
  const durationScore =
    maxDuration === minDuration
      ? 10
      : ((maxDuration - duration) / (maxDuration - minDuration)) * 10;
  score += durationScore;
  if (duration === minDuration) reasons.push("Fastest journey");

  return { bus, score: Math.round(score), reasons };
}

export function recommendBuses(buses: Bus[], limit = 3): ScoredBus[] {
  return buses
    .map((bus) => scoreBus(bus, buses))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
