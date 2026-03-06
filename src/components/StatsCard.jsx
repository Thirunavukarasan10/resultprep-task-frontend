export default function StatsCard({ label, value }) {
  return (
    <div className="flex flex-1 flex-col justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md sm:px-5 sm:py-5">
      <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">
        {label}
      </span>
      <span className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
        {value}
      </span>
    </div>
  );
}

