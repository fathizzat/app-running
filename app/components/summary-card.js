export default function SummaryCard({ icon: Icon, label, value, accent }) {
  return (
    <div className={`rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/20`}>
      <div className="flex items-center justify-between gap-4">
        <div className="rounded-2xl bg-slate-900/80 p-3 text-slate-200">
          <Icon className="h-6 w-6 text-lime-400" />
        </div>
        <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-400">
          {label}
        </span>
      </div>
      <div className="mt-6">
        <p className="text-4xl font-semibold text-white">{value}</p>
        <p className="mt-2 text-sm text-slate-400">Statistik lari Anda ditampilkan di sini.</p>
      </div>
    </div>
  );
}
