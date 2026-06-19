"use client";

import { motion } from "framer-motion";
import { MapPin, Route, Star } from "lucide-react";
import type { TripSummary } from "@/lib/types";
import { cn, formatDistance, getStoredDistanceUnit } from "@/lib/utils";

type SummaryBarProps = {
  summary: TripSummary;
  loading?: boolean;
};

const cards = [
  {
    key: "totalTrips" as const,
    label: "Total Trips",
    icon: Route,
  },
  {
    key: "totalDistance" as const,
    label: "Total Distance",
    icon: MapPin,
  },
  {
    key: "memorableTrips" as const,
    label: "Memorable Trips",
    icon: Star,
  },
];

function formatValue(key: (typeof cards)[number]["key"], summary: TripSummary) {
  if (key === "totalDistance") {
    return formatDistance(summary.totalDistance, getStoredDistanceUnit());
  }
  return summary[key].toLocaleString();
}

export function SummaryBar({ summary, loading }: SummaryBarProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {cards.map(({ key, label, icon: Icon }, index) => (
        <motion.article
          key={key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: index * 0.05 }}
          className={cn(
            "group relative overflow-hidden rounded-xl border border-border bg-surface p-5 transition-all duration-150",
            "hover:-translate-y-0.5 hover:border-border-hover hover:shadow-card-hover",
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              {loading ? (
                <div className="h-9 w-20 animate-shimmer rounded-lg skeleton-shimmer" />
              ) : (
                <p className="text-3xl font-semibold tracking-tight text-foreground">
                  {formatValue(key, summary)}
                </p>
              )}
              <p className="text-sm text-foreground-muted">{label}</p>
            </div>
            <div className="rounded-lg border border-border bg-surface-elevated p-2.5 text-foreground-muted transition-colors group-hover:text-accent">
              <Icon className="h-4 w-4" />
            </div>
          </div>
        </motion.article>
      ))}
    </section>
  );
}

export function SummaryBarSkeleton() {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="h-[108px] animate-shimmer rounded-xl border border-border skeleton-shimmer"
        />
      ))}
    </section>
  );
}

export function TripListSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-[148px] animate-shimmer rounded-xl border border-border skeleton-shimmer"
        />
      ))}
    </div>
  );
}
