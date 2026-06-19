"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertTriangle, Loader2 } from "lucide-react";
import type { DistanceUnit, Trip, TripInput } from "@/lib/types";
import {
  cn,
  displayToKm,
  fromDateTimeLocalValue,
  getStoredDistanceUnit,
  kmToDisplay,
  setStoredDistanceUnit,
  toDateTimeLocalValue,
} from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const tripFormSchema = z
  .object({
    startLocation: z.string().trim().min(1, "This field is required"),
    endLocation: z.string().trim().min(1, "This field is required"),
    startTime: z.string().min(1, "This field is required"),
    endTime: z.string().min(1, "This field is required"),
    distance: z
      .string()
      .trim()
      .min(1, "This field is required")
      .refine(
        (value) => !Number.isNaN(Number(value)) && Number(value) > 0,
        "Distance must be greater than zero",
      ),
    notes: z.string().max(500, "Notes must be 500 characters or fewer").optional(),
    distanceUnit: z.enum(["km", "mi"]),
  })
  .refine(
    (data) => {
      if (!data.startTime || !data.endTime) return true;
      return new Date(data.endTime) > new Date(data.startTime);
    },
    {
      message: "End time must be after start time",
      path: ["endTime"],
    },
  );

type TripFormValues = z.infer<typeof tripFormSchema>;

type TripFormProps = {
  trip?: Trip | null;
  onSubmit: (input: TripInput) => Promise<void>;
  onCancel: () => void;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
}

export function TripForm({ trip, onSubmit, onCancel }: TripFormProps) {
  const isEditing = Boolean(trip);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<TripFormValues>({
    resolver: zodResolver(tripFormSchema),
    mode: "onBlur",
    defaultValues: {
      startLocation: "",
      endLocation: "",
      startTime: "",
      endTime: "",
      distance: "",
      notes: "",
      distanceUnit: "km",
    },
  });

  const notes = watch("notes") ?? "";
  const distanceUnit = watch("distanceUnit");
  const notesCount = notes.length;

  useEffect(() => {
    const unit = getStoredDistanceUnit();
    if (trip) {
      reset({
        startLocation: trip.startLocation,
        endLocation: trip.endLocation,
        startTime: toDateTimeLocalValue(trip.startTime),
        endTime: toDateTimeLocalValue(trip.endTime),
        distance: String(kmToDisplay(trip.distanceKm, unit)),
        notes: trip.notes ?? "",
        distanceUnit: unit,
      });
    } else {
      reset({
        startLocation: "",
        endLocation: "",
        startTime: "",
        endTime: "",
        distance: "",
        notes: "",
        distanceUnit: unit,
      });
    }
  }, [trip, reset]);

  const setUnit = (unit: DistanceUnit) => {
    const currentDistance = watch("distance");
    const numericDistance = Number(currentDistance);
    if (numericDistance > 0) {
      const asKm = displayToKm(numericDistance, distanceUnit);
      setValue("distance", String(kmToDisplay(asKm, unit)), { shouldValidate: true });
    }
    setValue("distanceUnit", unit);
    setStoredDistanceUnit(unit);
  };

  const submit = async (values: TripFormValues) => {
    await onSubmit({
      startLocation: values.startLocation.trim(),
      endLocation: values.endLocation.trim(),
      startTime: fromDateTimeLocalValue(values.startTime),
      endTime: fromDateTimeLocalValue(values.endTime),
      distanceKm: displayToKm(Number(values.distance), values.distanceUnit),
      notes: values.notes?.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex h-full flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
        <Field label="Start Location" error={errors.startLocation?.message}>
          <Input
            placeholder="e.g. Mumbai"
            error={Boolean(errors.startLocation)}
            {...register("startLocation")}
          />
        </Field>

        <Field label="End Location" error={errors.endLocation?.message}>
          <Input
            placeholder="e.g. Pune"
            error={Boolean(errors.endLocation)}
            {...register("endLocation")}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Start Time" error={errors.startTime?.message}>
            <Input
              type="datetime-local"
              error={Boolean(errors.startTime)}
              {...register("startTime")}
            />
          </Field>
          <Field label="End Time" error={errors.endTime?.message}>
            <Input
              type="datetime-local"
              error={Boolean(errors.endTime)}
              {...register("endTime")}
            />
          </Field>
        </div>

        <Field label="Distance" error={errors.distance?.message}>
          <div className="flex gap-2">
            <Input
              type="number"
              min="0"
              step="0.1"
              placeholder="142"
              error={Boolean(errors.distance)}
              className="flex-1"
              {...register("distance")}
            />
            <UnitToggle unit={distanceUnit} onChange={setUnit} />
          </div>
        </Field>

        <Field label="Notes">
          <Textarea
            rows={3}
            maxLength={500}
            placeholder="Optional notes about this drive..."
            error={Boolean(errors.notes)}
            {...register("notes")}
          />
          <p
            className={cn(
              "mt-1.5 text-right text-xs",
              notesCount >= 490
                ? "text-red-400"
                : notesCount >= 400
                  ? "text-accent"
                  : "text-foreground-subtle",
            )}
          >
            {notesCount} / 500
          </p>
          <FieldError message={errors.notes?.message} />
        </Field>
      </div>

      <div className="border-t border-border px-6 py-5">
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting || !isValid} className="w-full sm:w-auto">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : isEditing ? (
              "Save changes"
            ) : (
              "Add trip"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-foreground-muted">{label}</span>
      {children}
      <FieldError message={error} />
    </label>
  );
}

function UnitToggle({
  unit,
  onChange,
}: {
  unit: DistanceUnit;
  onChange: (unit: DistanceUnit) => void;
}) {
  return (
    <div className="inline-flex shrink-0 rounded-lg border border-border bg-surface p-1">
      {(["km", "mi"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn(
            "rounded-md px-3 py-2 text-xs font-medium uppercase tracking-wide transition-all duration-150",
            unit === option
              ? "bg-surface-elevated text-foreground shadow-sm ring-1 ring-border"
              : "text-foreground-subtle hover:text-foreground-muted",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
