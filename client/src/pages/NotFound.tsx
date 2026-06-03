import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-6xl font-extrabold text-brand-600">404</h1>
      <p className="mt-2 text-slate-500">This page wandered off the map.</p>
      <Link to="/" className="mt-6 inline-block text-brand-600">← Back home</Link>
    </div>
  );
}
