import { api } from "./axios";
import type { ApiResponse, ForecastDay, Place, Trip, User, WeatherNow } from "@/types";

interface AuthPayload {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authApi = {
  register: (body: { name: string; email: string; password: string }) =>
    api.post<ApiResponse<AuthPayload>>("/auth/register", body),
  login: (body: { email: string; password: string }) =>
    api.post<ApiResponse<AuthPayload>>("/auth/login", body),
  forgotPassword: (email: string) => api.post<ApiResponse<{ resetToken?: string }>>("/auth/forgot-password", { email }),
  resetPassword: (token: string, password: string) =>
    api.post<ApiResponse<{ message: string }>>("/auth/reset-password", { token, password }),
};

export const tripApi = {
  list: () => api.get<ApiResponse<Trip[]>>("/trips"),
  get: (id: string) => api.get<ApiResponse<Trip>>(`/trips/${id}`),
  create: (body: unknown) => api.post<ApiResponse<Trip>>("/trips", body),
  update: (id: string, body: unknown) => api.patch<ApiResponse<Trip>>(`/trips/${id}`, body),
  remove: (id: string) => api.delete<ApiResponse<{ id: string }>>(`/trips/${id}`),
};

export const travelApi = {
  weatherNow: (city: string) => api.get<ApiResponse<WeatherNow>>("/travel/weather/current", { params: { city } }),
  forecast: (city: string) => api.get<ApiResponse<ForecastDay[]>>("/travel/weather/forecast", { params: { city } }),
  attractions: (city: string) => api.get<ApiResponse<Place[]>>("/travel/places/attractions", { params: { city } }),
  hotels: (city: string) => api.get<ApiResponse<Place[]>>("/travel/places/hotels", { params: { city } }),
  restaurants: (city: string) => api.get<ApiResponse<Place[]>>("/travel/places/restaurants", { params: { city } }),
};

export const userApi = {
  me: () => api.get<ApiResponse<User>>("/users/me"),
  updateProfile: (body: { name?: string; password?: string; avatarUrl?: string }) =>
    api.patch<ApiResponse<User>>("/users/me", body),
};
