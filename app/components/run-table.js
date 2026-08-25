"use client";

import Image from "next/image";

export default function RunTable({ runs, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-800/60 bg-slate-950/60 p-8 text-center text-slate-400">
        Memuat data lari...
      </div>
    );
  }

  if (!runs || runs.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-950/80 p-10 text-center text-slate-400">
        Belum ada sesi lari. Tambahkan sesi baru untuk mulai mencatat.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-800/70 bg-slate-900/70 shadow-inner shadow-slate-950/20">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-950/95 text-slate-300">
            <th className="px-5 py-4">Tanggal</th>
            <th className="px-5 py-4">Jarak</th>
            <th className="px-5 py-4">Durasi</th>
            <th className="px-5 py-4">Pace</th>
            <th className="px-5 py-4">Bukti</th>
            <th className="px-5 py-4">Catatan</th>
            <th className="px-5 py-4 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <tr key={run.id} className="border-t border-slate-800/80 hover:bg-slate-900/80">
              <td className="px-5 py-4 text-slate-100">{run.date}</td>
              <td className="px-5 py-4 text-lime-300">{run.distance} km</td>
              <td className="px-5 py-4 text-slate-200">{run.duration} m</td>
              <td className="px-5 py-4 text-cyan-300">{run.pace}</td>
              <td className="px-5 py-4">
                {run.imageUrl ? (
                  <a href={run.imageUrl} target="_blank" rel="noreferrer" aria-label="Buka foto bukti lari">
                    <Image src={run.imageUrl} alt="Bukti lari" width={80} height={56} className="h-14 w-20 rounded-xl object-cover ring-1 ring-slate-700" />
                  </a>
                ) : (
                  <span className="text-slate-500">-</span>
                )}
              </td>
              <td className="px-5 py-4 text-slate-400">{run.notes ?? "-"}</td>
              <td className="px-5 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(run)}
                    className="rounded-full bg-slate-800 px-3 py-2 text-slate-100 transition hover:bg-slate-700"
                  >
                    Ubah
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(run.id)}
                    className="rounded-full bg-rose-500 px-3 py-2 text-slate-950 transition hover:bg-rose-400"
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
