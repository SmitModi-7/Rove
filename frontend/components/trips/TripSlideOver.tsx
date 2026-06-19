"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Trip, TripInput } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { TripForm } from "./TripForm";

type TripSlideOverProps = {
  open: boolean;
  trip?: Trip | null;
  onClose: () => void;
  onSubmit: (input: TripInput) => Promise<void>;
};

export function TripSlideOver({
  open,
  trip,
  onClose,
  onSubmit,
}: TripSlideOverProps) {
  const isEditing = Boolean(trip);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = async (input: TripInput) => {
    await onSubmit(input);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-border bg-surface-elevated shadow-2xl sm:max-w-[480px]"
          >
            <header className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  {isEditing ? "Edit trip" : "Add trip"}
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  {isEditing ? "Edit Trip" : "Add Trip"}
                </h2>
                <p className="mt-1 text-sm text-foreground-muted">
                  {isEditing ? "Update trip details" : "Log a new drive"}
                </p>
              </div>
              <Button variant="icon" size="icon" onClick={onClose} aria-label="Close">
                <X className="h-4 w-4" />
              </Button>
            </header>

            <TripForm trip={trip} onSubmit={handleSubmit} onCancel={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
