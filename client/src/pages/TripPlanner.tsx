import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { tripApi } from "@/api/endpoints";
import type { Budget } from "@/types";

const budgets: Budget[] = ["LOW", "MEDIUM", "HIGH", "LUXURY"];

export default function TripPlanner() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    travelers: 1,
    budget: "MEDIUM" as Budget,
    generateItinerary: true,
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        travelers: Number(form.travelers),
        startDate: new Date(form.startDate).toISOString(),
        endDate: new Date(form.endDate).toISOString(),
      };
      const { data } = await tripApi.create(payload);
      toast.success("Trip created with itinerary!");
      navigate(`/trips/${data.data.id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Could not create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Plan a new trip</h1>
      <form onSubmit={submit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="From" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} required />
          <Input label="To" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} required />
          <Input label="Start date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
          <Input label="End date" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
          <Input label="Travelers" type="number" min={1} value={form.travelers} onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })} required />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">Budget</label>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value as Budget })}
            >
              {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.generateItinerary}
            onChange={(e) => setForm({ ...form, generateItinerary: e.target.checked })}
          />
          Generate an AI itinerary
        </label>
        <Button type="submit" loading={loading} className="w-full">Create Trip</Button>
      </form>
    </div>
  );
}
