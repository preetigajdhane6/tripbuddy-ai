export type Role = "USER" | "ADMIN";
export type Budget = "LOW" | "MEDIUM" | "HIGH" | "LUXURY";
export type TripStatus = "DRAFT" | "PLANNED" | "COMPLETED" | "CANCELLED";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string | null;
  createdAt?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals?: string[];
  estimatedCost?: number;
}

export interface Itinerary {
  summary: string;
  days: ItineraryDay[];
  tips: string[];
  estimatedTotalCost?: number;
}

export interface Trip {
  id: string;
  title: string;
  source: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: Budget;
  status: TripStatus;
  itinerary?: Itinerary | null;
  estimatedCost?: number | null;
  createdAt: string;
}

export interface WeatherNow {
  location: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  condition: string;
  description: string;
  icon: string;
  windSpeed: number;
}

export interface ForecastDay {
  date: string;
  temperature: number;
  min: number;
  max: number;
  condition: string;
  icon: string;
}

export interface Place {
  placeId: string;
  name: string;
  address: string;
  rating?: number;
  userRatingsTotal?: number;
  location?: { lat: number; lng: number };
  priceLevel?: number | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
