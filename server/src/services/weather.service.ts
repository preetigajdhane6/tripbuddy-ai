import axios from "axios";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

const BASE = "https://api.openweathermap.org/data/2.5";
const GEO = "https://api.openweathermap.org/geo/1.0";

interface GeoPoint { lat: number; lon: number; name: string; country: string }

async function geocode(city: string): Promise<GeoPoint> {
  const { data } = await axios.get(`${GEO}/direct`, {
    params: { q: city, limit: 1, appid: env.apis.openWeather },
  });
  if (!Array.isArray(data) || data.length === 0) throw ApiError.notFound(`City not found: ${city}`);
  const { lat, lon, name, country } = data[0];
  return { lat, lon, name, country };
}

export const weatherService = {
  // Current weather for a city name.
  async current(city: string) {
    if (!env.apis.openWeather) throw ApiError.internal("OpenWeather API key not configured");
    const point = await geocode(city);
    const { data } = await axios.get(`${BASE}/weather`, {
      params: { lat: point.lat, lon: point.lon, units: "metric", appid: env.apis.openWeather },
    });
    return {
      location: `${point.name}, ${point.country}`,
      temperature: data.main?.temp,
      feelsLike: data.main?.feels_like,
      humidity: data.main?.humidity,
      condition: data.weather?.[0]?.main,
      description: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
      windSpeed: data.wind?.speed,
    };
  },

  // 7-day-ish forecast using the free 5-day/3-hour endpoint, reduced to one entry per day.
  async forecast(city: string) {
    if (!env.apis.openWeather) throw ApiError.internal("OpenWeather API key not configured");
    const point = await geocode(city);
    const { data } = await axios.get(`${BASE}/forecast`, {
      params: { lat: point.lat, lon: point.lon, units: "metric", appid: env.apis.openWeather },
    });
    const byDay = new Map<string, any>();
    for (const item of data.list ?? []) {
      const day = item.dt_txt.split(" ")[0];
      // prefer the midday reading as representative
      if (!byDay.has(day) || item.dt_txt.includes("12:00:00")) byDay.set(day, item);
    }
    return Array.from(byDay.entries())
      .slice(0, 7)
      .map(([date, item]) => ({
        date,
        temperature: item.main?.temp,
        min: item.main?.temp_min,
        max: item.main?.temp_max,
        condition: item.weather?.[0]?.main,
        icon: item.weather?.[0]?.icon,
      }));
  },
};
