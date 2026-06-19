"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DeleteConfirmProps = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  loading?: boolean;
  className?: string;
};

export function DeleteConfirm({
  open,
  onCancel,
  onConfirm,
  loading,
  className,
}: DeleteConfirmProps) {
  if (!open) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5",
        className,
      )}
    >
      <p className="text-sm text-foreground-muted">Delete this trip?</p>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </div>
  );
}
