import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Spinner from "@/components/ui/Spinner";
import MapView from "@/components/MapView";
import PlacesList from "@/components/PlacesList";
import { ForecastStrip, WeatherNowCard } from "@/components/WeatherCard";
import { travelApi, tripApi } from "@/api/endpoints";
import type { ForecastDay, Place, Trip, WeatherNow } from "@/types";

export default function TripDetail() {
  const { id } = useParams<{ id: string }>();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [weather, setWeather] = useState<WeatherNow | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [attractions, setAttractions] = useState<Place[]>([]);
  const [hotels, setHotels] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const { data } = await tripApi.get(id);
        setTrip(data.data);
        const city = data.data.destination;
        // Fire travel lookups in parallel; ignore individual failures (missing API keys).
        const settle = await Promise.allSettled([
          travelApi.weatherNow(city),
          travelApi.forecast(city),
          travelApi.attractions(city),
          travelApi.hotels(city),
        ]);
        if (settle[0].status === "fulfilled") setWeather(settle[0].value.data.data);
        if (settle[1].status === "fulfilled") setForecast(settle[1].value.data.data);
        if (settle[2].status === "fulfilled") setAttractions(settle[2].value.data.data);
        if (settle[3].status === "fulfilled") setHotels(settle[3].value.data.data);
      } catch {
        toast.error("Could not load trip");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Spinner label="Loading trip details..." />;
  if (!trip) return <p>Trip not found.</p>;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold">{trip.title}</h1>
        <p className="text-slate-500">
          {trip.source} → {trip.destination} · {trip.travelers} traveler(s) · {trip.budget} budget
        </p>
      </header>

      {weather && (
        <div className="grid gap-4 lg:grid-cols-3">
          <WeatherNowCard data={weather} />
          <div className="lg:col-span-2"><ForecastStrip days={forecast} /></div>
        </div>
      )}

      {trip.itinerary && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Itinerary</h2>
          <p className="text-slate-600">{trip.itinerary.summary}</p>
          <div className="space-y-3">
            {trip.itinerary.days.map((day) => (
              <div key={day.day} className="rounded-lg border border-slate-200 bg-white p-4">
                <h3 className="font-medium">Day {day.day}: {day.title}</h3>
                <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
                  {day.activities.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
                {day.estimatedCost != null && (
                  <p className="mt-2 text-xs text-slate-400">Est. cost: ${day.estimatedCost}</p>
                )}
              </div>
            ))}
          </div>
          {trip.itinerary.tips?.length > 0 && (
            <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
              <strong>Tips:</strong>
              <ul className="mt-1 list-inside list-disc">
                {trip.itinerary.tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Map</h2>
        <MapView query={`${trip.destination}`} />
      </section>

      <PlacesList title="Top Attractions" places={attractions} />
      <PlacesList title="Hotels" places={hotels} />
    </div>
  );
}
