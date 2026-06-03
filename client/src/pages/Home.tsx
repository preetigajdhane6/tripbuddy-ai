import { Link } from "react-router-dom";
import { Sparkles, CloudSun, MapPin, Wallet } from "lucide-react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

const features = [
  { icon: Sparkles, title: "AI Itineraries", text: "Generate complete day-by-day plans in seconds." },
  { icon: CloudSun, title: "Live Weather", text: "Current conditions and a 7-day forecast." },
  { icon: MapPin, title: "Places & Maps", text: "Attractions, hotels and restaurants on a map." },
  { icon: Wallet, title: "Budget Aware", text: "Currency conversion and cost estimates." },
];

export default function Home() {
  const { accessToken } = useAuth();
  return (
    <div className="space-y-16">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Plan smarter trips with <span className="text-brand-600">TripBuddy AI</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Tell us where you're going. We'll handle the itinerary, weather, places and budget.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to={accessToken ? "/plan" : "/register"}>
            <Button>{accessToken ? "Plan a Trip" : "Get Started Free"}</Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary">Login</Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-5">
            <f.icon className="h-8 w-8 text-brand-600" />
            <h3 className="mt-3 font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
