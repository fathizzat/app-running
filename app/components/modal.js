"use client";

export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl rounded-3xl border border-slate-700/80 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/40 modal-panel">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Form</p>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-900/90 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Tutup
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
