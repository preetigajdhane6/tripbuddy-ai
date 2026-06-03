import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus, MapPin, Calendar, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { tripApi } from "@/api/endpoints";
import type { Trip } from "@/types";

const statusColor: Record<string, string> = {
  DRAFT: "bg-slate-100 text-slate-600",
  PLANNED: "bg-brand-100 text-brand-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function Dashboard() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await tripApi.list();
      setTrips(data.data);
    } catch {
      toast.error("Failed to load trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this trip?")) return;
    await tripApi.remove(id);
    setTrips((t) => t.filter((x) => x.id !== id));
    toast.success("Trip deleted");
  };

  if (loading) return <Spinner label="Loading your trips..." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your trips</h1>
        <Link to="/plan">
          <Button><Plus className="h-4 w-4" /> New Trip</Button>
        </Link>
      </div>

      {trips.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          No trips yet. <Link to="/plan" className="text-brand-600">Plan your first trip →</Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => (
            <div key={trip.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold">{trip.title}</h3>
                <span className={`rounded-full px-2 py-0.5 text-xs ${statusColor[trip.status]}`}>{trip.status}</span>
              </div>
              <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                <MapPin className="h-4 w-4" /> {trip.source} → {trip.destination}
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <Calendar className="h-4 w-4" />
                {new Date(trip.startDate).toLocaleDateString()} – {new Date(trip.endDate).toLocaleDateString()}
              </p>
              <div className="mt-4 flex gap-2">
                <Link to={`/trips/${trip.id}`} className="flex-1">
                  <Button variant="secondary" className="w-full">View</Button>
                </Link>
                <Button variant="danger" onClick={() => remove(trip.id)}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
