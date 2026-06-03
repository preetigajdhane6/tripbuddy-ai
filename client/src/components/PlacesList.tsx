import { Star } from "lucide-react";
import type { Place } from "@/types";

export default function PlacesList({ title, places }: { title: string; places: Place[] }) {
  if (!places.length) return null;
  return (
    <section className="space-y-3">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {places.map((p) => (
          <div key={p.placeId} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{p.name}</p>
              {p.rating != null && (
                <span className="flex items-center gap-1 text-sm text-amber-500">
                  <Star className="h-4 w-4 fill-amber-400" /> {p.rating}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-500">{p.address}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
