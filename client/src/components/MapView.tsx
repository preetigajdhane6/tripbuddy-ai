interface Props {
  query: string;            // e.g. "Paris, France" or "London to Paris"
  height?: number;
}

// Lightweight Google Maps Embed (no SDK needed). Uses a browser-restricted key.
export default function MapView({ query, height = 360 }: Props) {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!key) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        Set VITE_GOOGLE_MAPS_API_KEY to display the interactive map.
      </div>
    );
  }
  const src = `https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent(query)}`;
  return (
    <iframe
      title="map"
      width="100%"
      height={height}
      loading="lazy"
      className="rounded-xl border border-slate-200"
      referrerPolicy="no-referrer-when-downgrade"
      src={src}
    />
  );
}
