import { z } from "zod";

export const tripInputSchema = z
  .object({
    startLocation: z.string().trim().min(1, "Start location is required"),
    endLocation: z.string().trim().min(1, "End location is required"),
    startTime: z.string().datetime({ message: "Invalid start time" }),
    endTime: z.string().datetime({ message: "Invalid end time" }),
    distance: z.number().positive("Distance must be greater than zero"),
    notes: z
      .string()
      .max(500, "Notes must be 500 characters or fewer")
      .optional()
      .nullable()
      .transform((value) => (value?.trim() ? value.trim() : null)),
    isMemorable: z.boolean().optional(),
  })
  .refine((data) => new Date(data.endTime) >= new Date(data.startTime), {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export const tripUpdateSchema = z
  .object({
    startLocation: z.string().trim().min(1, "Start location is required").optional(),
    endLocation: z.string().trim().min(1, "End location is required").optional(),
    startTime: z.string().datetime({ message: "Invalid start time" }).optional(),
    endTime: z.string().datetime({ message: "Invalid end time" }).optional(),
    distance: z.number().positive("Distance must be greater than zero").optional(),
    notes: z
      .string()
      .max(500, "Notes must be 500 characters or fewer")
      .optional()
      .nullable()
      .transform((value) => (value?.trim() ? value.trim() : null)),
    isMemorable: z.boolean().optional(),
  })
  .refine(
    (data) => {
      if (!data.startTime || !data.endTime) return true;
      return new Date(data.endTime) >= new Date(data.startTime);
    },
    {
      message: "End time must be after start time",
      path: ["endTime"],
    },
  );

export type TripInput = z.infer<typeof tripInputSchema>;
