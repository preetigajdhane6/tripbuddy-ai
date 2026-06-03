import axios from "axios";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

const BASE = "https://maps.googleapis.com/maps/api/place";

type PlaceType = "tourist_attraction" | "lodging" | "restaurant";

async function textSearch(query: string, type: PlaceType) {
  if (!env.apis.googleMaps) throw ApiError.internal("Google Maps API key not configured");
  const { data } = await axios.get(`${BASE}/textsearch/json`, {
    params: { query, type, key: env.apis.googleMaps },
  });
  if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
    throw ApiError.badRequest(`Google Places error: ${data.status}`);
  }
  return (data.results ?? []).slice(0, 10).map((p: any) => ({
    placeId: p.place_id,
    name: p.name,
    address: p.formatted_address,
    rating: p.rating,
    userRatingsTotal: p.user_ratings_total,
    location: p.geometry?.location,
    photoRef: p.photos?.[0]?.photo_reference ?? null,
    priceLevel: p.price_level ?? null,
  }));
}

export const placesService = {
  attractions: (city: string) => textSearch(`top tourist attractions in ${city}`, "tourist_attraction"),
  hotels: (city: string) => textSearch(`hotels in ${city}`, "lodging"),
  restaurants: (city: string) => textSearch(`best restaurants in ${city}`, "restaurant"),
  activities: (city: string) => textSearch(`things to do in ${city}`, "tourist_attraction"),

  // Geocode for map centering.
  async geocode(city: string) {
    if (!env.apis.googleMaps) throw ApiError.internal("Google Maps API key not configured");
    const { data } = await axios.get("https://maps.googleapis.com/maps/api/geocode/json", {
      params: { address: city, key: env.apis.googleMaps },
    });
    const result = data.results?.[0];
    if (!result) throw ApiError.notFound(`Could not geocode: ${city}`);
    return { formatted: result.formatted_address, location: result.geometry.location };
  },
};
