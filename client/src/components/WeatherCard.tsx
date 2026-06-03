import type { ForecastDay, WeatherNow } from "@/types";

export function WeatherNowCard({ data }: { data: WeatherNow }) {
  return (
    <div className="rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 p-5 text-white shadow">
      <p className="text-sm opacity-80">{data.location}</p>
      <div className="mt-1 flex items-end gap-2">
        <span className="text-4xl font-bold">{Math.round(data.temperature)}°C</span>
        <span className="mb-1 capitalize">{data.description}</span>
      </div>
      <div className="mt-3 flex gap-4 text-xs opacity-90">
        <span>Feels {Math.round(data.feelsLike)}°</span>
        <span>Humidity {data.humidity}%</span>
        <span>Wind {data.windSpeed} m/s</span>
      </div>
    </div>
  );
}

export function ForecastStrip({ days }: { days: ForecastDay[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
      {days.map((d) => (
        <div key={d.date} className="rounded-lg border border-slate-200 bg-white p-3 text-center text-sm">
          <p className="font-medium">{new Date(d.date).toLocaleDateString(undefined, { weekday: "short" })}</p>
          <p className="text-lg font-bold">{Math.round(d.temperature)}°</p>
          <p className="text-xs capitalize text-slate-500">{d.condition}</p>
        </div>
      ))}
    </div>
  );
}
