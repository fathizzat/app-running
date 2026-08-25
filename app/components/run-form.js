"use client";

export default function RunForm({ draft, onChange, onSubmit, onClose, saving, computedPace }) {
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Tanggal</span>
          <input
            type="date"
            value={draft.date}
            onChange={(event) => onChange({ ...draft, date: event.target.value })}
            className="w-full rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span>Jarak (km)</span>
          <input
            type="number"
            step="0.1"
            min="0"
            value={draft.distance}
            onChange={(event) => onChange({ ...draft, distance: event.target.value })}
            placeholder="5.0"
            className="w-full rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Durasi (menit)</span>
          <input
            type="number"
            min="0"
            value={draft.duration}
            onChange={(event) => onChange({ ...draft, duration: event.target.value })}
            placeholder="45"
            className="w-full rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
          />
        </label>

        <div className="flex flex-col justify-end rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm">
          <span className="text-sm text-slate-400">Pace Terhitung</span>
          <p className="mt-2 text-lg font-semibold text-white">{computedPace}</p>
        </div>
      </div>

      <label className="space-y-2 text-sm text-slate-300">
        <span>Catatan</span>
        <textarea
          rows="4"
          value={draft.notes}
          onChange={(event) => onChange({ ...draft, notes: event.target.value })}
          placeholder="Kondisi jalan, cuaca, atau target sesi..."
          className="w-full rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
        />
      </label>

      <label className="space-y-2 text-sm text-slate-300">
        <span>Foto / Bukti Lari</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => onChange({ ...draft, imageFile: event.target.files?.[0] || null })}
          className="block w-full rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-lime-500 file:px-4 file:py-2 file:font-semibold file:text-slate-950"
        />
        <span className="block text-xs text-slate-500">JPG, PNG, atau WEBP. Maksimal 10 MB.</span>
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl border border-slate-700/80 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={saving}
          className="rounded-2xl bg-lime-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {saving ? "Menyimpan..." : "Simpan Sesi"}
        </button>
      </div>
    </form>
  );
}
