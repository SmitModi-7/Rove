export interface Trip {
  id: string;
  startLocation: string;
  endLocation: string;
  startTime: string;
  endTime: string;
  distanceKm: number;
  notes?: string;
  isMemorable: boolean;
  createdAt: string;
}

export type TripSummary = {
  totalTrips: number;
  totalDistance: number;
  memorableTrips: number;
};

export type TripInput = {
  startLocation: string;
  endLocation: string;
  startTime: string;
  endTime: string;
  distanceKm: number;
  notes?: string;
  isMemorable?: boolean;
};

export type TripFilter = "all" | "memorable";

export type DistanceUnit = "km" | "mi";
