import type { Trip, TripInput, TripSummary } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type ApiTrip = {
  id: string;
  startLocation: string;
  endLocation: string;
  startTime: string;
  endTime: string;
  distance: number;
  notes: string | null;
  isMemorable: boolean;
  createdAt: string;
  updatedAt: string;
};

function mapTrip(api: ApiTrip): Trip {
  return {
    id: api.id,
    startLocation: api.startLocation,
    endLocation: api.endLocation,
    startTime: api.startTime,
    endTime: api.endTime,
    distanceKm: api.distance,
    notes: api.notes ?? undefined,
    isMemorable: api.isMemorable,
    createdAt: api.createdAt,
  };
}

function toApiPayload(input: Partial<TripInput>) {
  const payload: Record<string, unknown> = { ...input };
  if (input.distanceKm !== undefined) {
    payload.distance = input.distanceKm;
    delete payload.distanceKm;
  }
  if (input.notes === undefined) {
    delete payload.notes;
  } else {
    payload.notes = input.notes || null;
  }
  return payload;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    let message = "Something went wrong";
    try {
      const body = await response.json();
      message = body.error || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function getTrips(filter: "all" | "memorable" = "all") {
  const query = filter === "memorable" ? "?memorable=true" : "";
  const data = await request<ApiTrip[]>(`/trips${query}`);
  return data.map(mapTrip);
}

export async function getTripSummary(): Promise<TripSummary> {
  return request<TripSummary>("/trips/summary");
}

export async function createTrip(input: TripInput) {
  const trip = await request<ApiTrip>("/trips", {
    method: "POST",
    body: JSON.stringify(toApiPayload(input)),
  });
  return mapTrip(trip);
}

export async function updateTrip(id: string, input: Partial<TripInput>) {
  const trip = await request<ApiTrip>(`/trips/${id}`, {
    method: "PATCH",
    body: JSON.stringify(toApiPayload(input)),
  });
  return mapTrip(trip);
}

export async function deleteTrip(id: string) {
  return request<void>(`/trips/${id}`, {
    method: "DELETE",
  });
}

export async function toggleMemorable(trip: Trip) {
  return updateTrip(trip.id, { isMemorable: !trip.isMemorable });
}
