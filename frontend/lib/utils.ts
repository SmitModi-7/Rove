import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  differenceInMinutes,
  format,
  isValid,
  parseISO,
} from "date-fns";
import type { DistanceUnit } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTripDate(iso: string): string {
  const date = parseISO(iso);
  if (!isValid(date)) return iso;
  return format(date, "EEE, d MMM yyyy · h:mm a");
}

export function formatTripTimeRange(startIso: string, endIso: string): string {
  const start = parseISO(startIso);
  const end = parseISO(endIso);
  if (!isValid(start) || !isValid(end)) return "";

  const sameDay = format(start, "yyyy-MM-dd") === format(end, "yyyy-MM-dd");
  if (sameDay) {
    return `${format(start, "EEE, d MMM yyyy · h:mm a")} → ${format(end, "h:mm a")}`;
  }
  return `${formatTripDate(startIso)} → ${format(end, "h:mm a")}`;
}

export function formatDuration(startIso: string, endIso: string): string {
  const start = parseISO(startIso);
  const end = parseISO(endIso);
  if (!isValid(start) || !isValid(end) || end <= start) return "—";

  const totalMinutes = differenceInMinutes(end, start);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

export function formatDistance(valueKm: number, unit: DistanceUnit = "km"): string {
  const value = unit === "mi" ? valueKm / 1.60934 : valueKm;
  const label = unit === "mi" ? "mi" : "km";
  return `${value.toLocaleString("en-US", { maximumFractionDigits: 1 })} ${label}`;
}

export function kmToDisplay(valueKm: number, unit: DistanceUnit): number {
  if (unit === "mi") return Math.round((valueKm / 1.60934) * 10) / 10;
  return Math.round(valueKm * 10) / 10;
}

export function displayToKm(value: number, unit: DistanceUnit): number {
  if (unit === "mi") return value * 1.60934;
  return value;
}

export function toDateTimeLocalValue(value?: string) {
  if (!value) return "";
  const date = parseISO(value);
  if (!isValid(date)) return "";
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
}

export function fromDateTimeLocalValue(value: string) {
  return new Date(value).toISOString();
}

export const DISTANCE_UNIT_KEY = "rove-distance-unit";

export function getStoredDistanceUnit(): DistanceUnit {
  if (typeof window === "undefined") return "km";
  const stored = localStorage.getItem(DISTANCE_UNIT_KEY);
  return stored === "mi" ? "mi" : "km";
}

export function setStoredDistanceUnit(unit: DistanceUnit) {
  localStorage.setItem(DISTANCE_UNIT_KEY, unit);
}
