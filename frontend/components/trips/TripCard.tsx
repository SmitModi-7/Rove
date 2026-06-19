"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Pencil, Route, Star, Trash2 } from "lucide-react";
import type { DistanceUnit, Trip } from "@/lib/types";
import {
  cn,
  formatDistance,
  formatDuration,
  formatTripTimeRange,
} from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeleteConfirm } from "./DeleteConfirm";

type TripCardProps = {
  trip: Trip;
  index: number;
  distanceUnit: DistanceUnit;
  onEdit: (trip: Trip) => void;
  onDelete: (trip: Trip) => Promise<void>;
  onToggleMemorable: (trip: Trip) => Promise<void>;
  removing?: boolean;
};

export function TripCard({
  trip,
  index,
  distanceUnit,
  onEdit,
  onDelete,
  onToggleMemorable,
  removing,
}: TripCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    if (!confirmOpen) return;
    const timer = window.setTimeout(() => setConfirmOpen(false), 5000);
    return () => window.clearTimeout(timer);
  }, [confirmOpen]);

  const notesPreview =
    trip.notes && trip.notes.length > 80
      ? `${trip.notes.slice(0, 80)}...`
      : trip.notes;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(trip);
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  const handleToggle = async () => {
    setToggling(true);
    try {
      await onToggleMemorable(trip);
    } finally {
      setToggling(false);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={
        removing
          ? { opacity: 0, height: 0, marginBottom: 0, scale: 0.98 }
          : { opacity: 1, y: 0, height: "auto" }
      }
      transition={{
        duration: removing ? 0.25 : 0.3,
        delay: removing ? 0 : index * 0.04,
        ease: "easeOut",
      }}
      className={cn(
        "group overflow-hidden rounded-xl border border-border bg-surface transition-all duration-150",
        "hover:border-border-hover hover:shadow-card-hover",
        removing && "pointer-events-none",
      )}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 className="truncate text-base font-semibold text-foreground">
                {trip.startLocation}
              </h3>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-foreground-subtle" />
              <h3 className="truncate text-base font-semibold text-foreground">
                {trip.endLocation}
              </h3>
            </div>

            <p className="text-sm text-foreground-muted">
              {formatTripTimeRange(trip.startTime, trip.endTime)}
            </p>

            <p className="text-xs text-foreground-subtle">
              Duration · {formatDuration(trip.startTime, trip.endTime)}
            </p>

            {notesPreview && (
              <p className="text-sm italic leading-relaxed text-foreground-muted">
                {notesPreview}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-col items-end gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              animate={
                trip.isMemorable
                  ? { scale: [1, 1.3, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.15 }}
              onClick={handleToggle}
              disabled={toggling}
              aria-label={trip.isMemorable ? "Unmark memorable" : "Mark memorable"}
              className={cn(
                "rounded-lg p-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                trip.isMemorable
                  ? "text-accent hover:bg-accent/10"
                  : "text-foreground-subtle hover:bg-surface-elevated hover:text-foreground-muted",
              )}
            >
              <Star
                className={cn("h-4 w-4", trip.isMemorable && "fill-current")}
              />
            </motion.button>

            <Badge variant="default">
              <Route className="h-3 w-3" />
              {formatDistance(trip.distanceKm, distanceUnit)}
            </Badge>
          </div>
        </div>

        <div
          className={cn(
            "mt-4 flex items-center justify-end gap-1 transition-opacity duration-150",
            "opacity-100 sm:opacity-0 sm:group-hover:opacity-100",
          )}
        >
          <Button
            variant="icon"
            size="icon"
            aria-label="Edit trip"
            onClick={() => onEdit(trip)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="icon"
            size="icon"
            aria-label="Delete trip"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <DeleteConfirm
          open={confirmOpen}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={handleDelete}
          loading={deleting}
          className="mt-4"
        />
      </div>
    </motion.article>
  );
}
