"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { TripFilter } from "@/lib/types";

type FilterControlProps = {
  value: TripFilter;
  onChange: (value: TripFilter) => void;
};

const options: { value: TripFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "memorable", label: "Memorable" },
];

export function FilterControl({ value, onChange }: FilterControlProps) {
  return (
    <div className="relative inline-flex rounded-lg border border-border bg-surface p-1">
      {options.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "relative z-10 min-w-[96px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150",
              active ? "text-foreground" : "text-foreground-muted hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-md bg-surface-elevated shadow-sm ring-1 ring-border"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
