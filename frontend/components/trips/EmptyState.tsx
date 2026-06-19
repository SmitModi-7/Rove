"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  onAdd: () => void;
  memorableOnly?: boolean;
};

export function EmptyState({ onAdd, memorableOnly }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-20 text-center"
    >
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-surface">
        <RoadIllustration />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-foreground">
        {memorableOnly ? "No memorable trips yet" : "No trips yet"}
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-foreground-muted">
        {memorableOnly
          ? "Star a drive to save the routes, commutes, and journeys worth remembering."
          : "Start logging your drives to see them here."}
      </p>
      {!memorableOnly && (
        <Button className="mt-8" size="lg" onClick={onAdd}>
          <Plus className="h-4 w-4" />
          Add your first trip
        </Button>
      )}
    </motion.div>
  );
}

function RoadIllustration() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className="h-14 w-14 text-foreground-subtle"
      aria-hidden
    >
      <path
        d="M8 56 L28 24 L52 24 L72 56"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 24 L40 56 M44 24 L40 56"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity="0.5"
      />
      <circle cx="40" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 62 H64"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
