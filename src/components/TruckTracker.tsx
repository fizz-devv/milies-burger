"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Navigation } from "lucide-react";
import { WEEKLY_STOPS, type TruckStop } from "@/lib/truck-data";

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function getParisTime(): { dayIndex: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);

  return { dayIndex: dayMap[weekday] ?? 1, minutes: hour * 60 + minute };
}

function findActiveOrNextStop(
  dayIndex: number,
  minutes: number
): { stop: TruckStop; isOpenNow: boolean } {
  // 1. Check if currently open
  for (const stop of WEEKLY_STOPS) {
    if (
      stop.dayIndex === dayIndex &&
      minutes >= toMinutes(stop.open) &&
      minutes < toMinutes(stop.close)
    ) {
      return { stop, isOpenNow: true };
    }
  }

  // 2. Otherwise pick the soonest upcoming stop in the 7-day cycle
  let bestStop = WEEKLY_STOPS[0];
  let bestDelta = Number.POSITIVE_INFINITY;

  for (const stop of WEEKLY_STOPS) {
    let dayDiff = (stop.dayIndex - dayIndex + 7) % 7;
    const openMins = toMinutes(stop.open);
    if (dayDiff === 0 && openMins <= minutes) {
      dayDiff = 7;
    }
    const delta = dayDiff * 1440 + (openMins - minutes);
    if (delta < bestDelta) {
      bestDelta = delta;
      bestStop = stop;
    }
  }

  return { stop: bestStop, isOpenNow: false };
}

interface TruckTrackerProps {
  compact?: boolean;
}

export function TruckTracker({ compact = false }: TruckTrackerProps) {
  const [live, setLive] = useState<{
    dayIndex: number;
    activeStopId: string;
    isOpenNow: boolean;
  } | null>(null);

  useEffect(() => {
    const update = () => {
      const { dayIndex, minutes } = getParisTime();
      const { stop, isOpenNow } = findActiveOrNextStop(dayIndex, minutes);
      setLive({ dayIndex, activeStopId: stop.id, isOpenNow });
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WEEKLY_STOPS.map((stop) => {
          const isHighlighted = live?.activeStopId === stop.id;
          const isOpen = isHighlighted && live?.isOpenNow;

          return (
            <article
              key={stop.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                isHighlighted
                  ? "border-navy bg-navy text-cream shadow-sm"
                  : "border-border-warm bg-cream text-ink"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      isHighlighted
                        ? "bg-crimson text-cream"
                        : "bg-parchment text-navy"
                    }`}
                  >
                    {stop.dayName} · {stop.serviceLabel}
                  </span>

                  {isHighlighted && (
                    <span className="text-[11px] font-bold text-bun-soft">
                      {isOpen ? "● Ouvert" : "Prochain arrêt"}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-4 font-serif text-xl font-bold leading-snug ${
                    isHighlighted ? "text-cream" : "text-navy"
                  }`}
                >
                  {stop.spotName}
                </h3>

                <p
                  className={`mt-1.5 flex items-start gap-1.5 text-sm ${
                    isHighlighted ? "text-cream/80" : "text-slate"
                  }`}
                >
                  <MapPin
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isHighlighted ? "text-bun-soft" : "text-crimson"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {stop.street}, {stop.postalCode} {stop.city}
                  </span>
                </p>

                <p
                  className={`mt-2 flex items-center gap-1.5 text-sm font-semibold tabular-nums ${
                    isHighlighted ? "text-bun-soft" : "text-ink"
                  }`}
                >
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{stop.timeDisplay}</span>
                </p>
              </div>

              <a
                href={stop.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isHighlighted
                    ? "bg-cream text-navy hover:bg-bun-soft"
                    : "border border-navy/20 bg-parchment text-navy hover:border-navy hover:bg-navy hover:text-cream"
                }`}
              >
                <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Itinéraire Google Maps</span>
              </a>
            </article>
          );
        })}
      </div>

      {!compact && (
        <p className="text-xs text-muted">
          Lundi, vendredi, samedi et dimanche : fermé en tournée publique
          (disponible sur privatisation d&apos;événements dès 30 personnes).
          Planning relevé sur la carte officielle — créneaux susceptibles
          d&apos;évoluer sur{" "}
          <a
            href="https://www.instagram.com/milies_burger/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline decoration-crimson underline-offset-2"
          >
            @milies_burger
          </a>
          .
        </p>
      )}
    </div>
  );
}
