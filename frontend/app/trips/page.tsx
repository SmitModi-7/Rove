"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gauge, Plus, X } from "lucide-react";
import {
  createTrip,
  deleteTrip,
  getTripSummary,
  getTrips,
  toggleMemorable,
  updateTrip,
} from "@/lib/api";
import type { DistanceUnit, Trip, TripFilter, TripInput, TripSummary } from "@/lib/types";
import { getStoredDistanceUnit } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { EmptyState } from "@/components/trips/EmptyState";
import { FilterControl } from "@/components/trips/FilterControl";
import { SummaryBar, TripListSkeleton } from "@/components/trips/SummaryBar";
import { TripCard } from "@/components/trips/TripCard";
import { TripSlideOver } from "@/components/trips/TripSlideOver";

const emptySummary: TripSummary = {
  totalTrips: 0,
  totalDistance: 0,
  memorableTrips: 0,
};

export default function TripsPage() {
  const { toast } = useToast();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [summary, setSummary] = useState<TripSummary>(emptySummary);
  const [filter, setFilter] = useState<TripFilter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>("km");

  const [panelOpen, setPanelOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setDistanceUnit(getStoredDistanceUnit());
  }, []);

  const loadData = useCallback(async (activeFilter: TripFilter) => {
    setLoading(true);
    setError(null);
    try {
      const [nextTrips, nextSummary] = await Promise.all([
        getTrips(activeFilter),
        getTripSummary(),
      ]);
      setTrips(nextTrips);
      setSummary(nextSummary);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Failed to load trips. Is the API running?",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(filter);
  }, [filter, loadData]);

  const openCreate = () => {
    setEditingTrip(null);
    setPanelOpen(true);
  };

  const openEdit = (trip: Trip) => {
    setEditingTrip(trip);
    setPanelOpen(true);
  };

  const handleCreate = async (input: TripInput) => {
    await createTrip(input);
    toast("Trip added");
    await loadData(filter);
  };

  const handleUpdate = async (input: TripInput) => {
    if (!editingTrip) return;
    await updateTrip(editingTrip.id, input);
    toast("Trip updated");
    await loadData(filter);
  };

  const handleDelete = async (trip: Trip) => {
    setRemovingIds((current) => new Set(current).add(trip.id));
    await new Promise((resolve) => setTimeout(resolve, 250));
    await deleteTrip(trip.id);
    setTrips((current) => current.filter((item) => item.id !== trip.id));
    setRemovingIds((current) => {
      const next = new Set(current);
      next.delete(trip.id);
      return next;
    });
    await loadData(filter);
    toast("Trip deleted");
  };

  const handleToggleMemorable = async (trip: Trip) => {
    await toggleMemorable(trip);
    await loadData(filter);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface">
              <Gauge className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                ROVE
              </p>
              <h1 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                Drive Trip Logger
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        <SummaryBar summary={summary} loading={loading} />

        {filter === "memorable" && !loading && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between gap-3 rounded-lg border border-accent/20 bg-accent/5 px-4 py-3"
          >
            <p className="text-sm text-foreground-muted">
              Showing memorable trips only
            </p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="inline-flex items-center gap-1.5 text-sm text-accent transition hover:text-accent-hover"
            >
              Clear filter
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}

        <section className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-border bg-surface p-2 text-foreground-muted">
                <Gauge className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  My Trips
                </h2>
                <p className="text-sm text-foreground-muted">
                  Sorted by most recent first
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <FilterControl value={filter} onChange={setFilter} />
              <Button size="lg" onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Trip
              </Button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {loading ? (
            <TripListSkeleton />
          ) : trips.length === 0 ? (
            <EmptyState onAdd={openCreate} memorableOnly={filter === "memorable"} />
          ) : (
            <div className="space-y-3">
              {trips.map((trip, index) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  index={index}
                  distanceUnit={distanceUnit}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                  onToggleMemorable={handleToggleMemorable}
                  removing={removingIds.has(trip.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <TripSlideOver
        open={panelOpen}
        trip={editingTrip}
        onClose={() => {
          setPanelOpen(false);
          setEditingTrip(null);
        }}
        onSubmit={editingTrip ? handleUpdate : handleCreate}
      />
    </div>
  );
}
