"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Edit3,
  Plus,
  Sparkles,
  Trash2,
  Clock3,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import Modal from "@/app/components/modal";
import RunForm from "@/app/components/run-form";
import RunTable from "@/app/components/run-table";
import SummaryCard from "@/app/components/summary-card";

const formatDuration = (minutes) => {
  const total = Number(minutes);
  if (!total || total <= 0) return "0m";
  const hrs = Math.floor(total / 60);
  const mins = Math.round(total % 60);
  return `${hrs > 0 ? `${hrs}h ` : ""}${mins}m`;
};

const formatPace = (distance, duration) => {
  const km = Number(distance);
  const mins = Number(duration);
  if (!km || km <= 0 || !mins || mins <= 0) return "-";
  const pace = mins / km;
  const paceMinutes = Math.floor(pace);
  const paceSeconds = Math.round((pace - paceMinutes) * 60);
  return `${paceMinutes}:${paceSeconds.toString().padStart(2, "0")} /km`;
};

export default function Home() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState({
    date: "",
    distance: "",
    duration: "",
    notes: "",
  });
  const [editRun, setEditRun] = useState(null);
  const envMissing = !supabase;

  const summary = useMemo(() => {
    const totalDistance = runs.reduce((acc, run) => acc + Number(run.distance), 0);
    const totalDuration = runs.reduce((acc, run) => acc + Number(run.duration), 0);
    const averagePace = totalDistance ? formatPace(totalDistance, totalDuration) : "-";
    return {
      totalDistance: totalDistance.toFixed(1),
      totalDuration: formatDuration(totalDuration),
      averagePace,
    };
  }, [runs]);

  useEffect(() => {
    if (envMissing) {
      setLoading(false);
      return;
    }
    void fetchRuns();
  }, [envMissing]);

  const fetchRuns = async () => {
    if (!supabase) return;
    setLoading(true);
    const { error, data } = await supabase
      .from("runs")
      .select("id,date,distance,duration,pace,notes")
      .order("date", { ascending: false });

    if (error) {
      console.error("Supabase read error", error);
    } else {
      setRuns(data ?? []);
    }
    setLoading(false);
  };

  const openAddModal = () => {
    setEditRun(null);
    setDraft({ date: "", distance: "", duration: "", notes: "" });
    setModalOpen(true);
  };

  const openEditModal = (run) => {
    setEditRun(run);
    setDraft({
      date: run.date,
      distance: String(run.distance),
      duration: String(run.duration),
      notes: run.notes || "",
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditRun(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!supabase) {
      alert("Supabase environment variables belum dikonfigurasi. Periksa .env.local.");
      return;
    }

    const distance = Number(draft.distance ?? 0);
    const duration = Number(draft.duration ?? 0);
    if (!draft.date || !distance || !duration) {
      alert("Isi tanggal, jarak, dan durasi terlebih dahulu.");
      return;
    }

    const pace = formatPace(distance, duration);
    const payload = {
      date: draft.date,
      distance,
      duration,
      pace,
      notes: draft.notes,
    };

    setSaving(true);

    if (editRun) {
      const { error } = await supabase.from("runs").update(payload).eq("id", editRun.id);
      if (error) {
        console.error("Supabase update error", error);
        alert("Gagal memperbarui catatan lari.");
      }
    } else {
      const { error } = await supabase.from("runs").insert(payload);
      if (error) {
        console.error("Supabase insert error", error);
        alert("Gagal menambahkan sesi lari.");
      }
    }

    setSaving(false);
    setModalOpen(false);
    setEditRun(null);
    void fetchRuns();
  };

  const handleDelete = async (id) => {
    if (!supabase) {
      alert("Supabase environment variables belum dikonfigurasi. Periksa .env.local.");
      return;
    }
    const confirmed = window.confirm("Hapus sesi lari ini? Tindakan ini tidak dapat dikembalikan.");
    if (!confirmed) return;
    setLoading(true);
    const { error } = await supabase.from("runs").delete().eq("id", id);
    if (error) {
      console.error("Supabase delete error", error);
      alert("Gagal menghapus sesi lari.");
      setLoading(false);
      return;
    }
    await fetchRuns();
  };

  return (
    <main className="min-h-screen px-4 py-8 md:px-8 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/5 backdrop-blur-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-lime-300 shadow-sm shadow-lime-500/10">
                <Activity className="h-4 w-4" />
                Tracker Lari
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                  Pantau sesi lari Anda.
                </h1>
                <p className="max-w-2xl text-slate-400">
                  Tambahkan, edit, dan hapus catatan lari dengan tampilan dashboard responsif dan ringkas.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lime-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-lime-500/20 transition hover:-translate-y-0.5 hover:bg-lime-400"
            >
              <Plus className="h-4 w-4" />
              Tambah Sesi
            </button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            icon={Sparkles}
            label="Total Jarak"
            value={`${summary.totalDistance} km`}
            accent="from-lime-400 to-cyan-500"
          />
          <SummaryCard
            icon={Clock3}
            label="Total Waktu"
            value={summary.totalDuration}
            accent="from-cyan-400 to-blue-600"
          />
          <SummaryCard
            icon={ArrowUpRight}
            label="Rata-rata Pace"
            value={summary.averagePace}
            accent="from-sky-500 to-violet-500"
          />
        </section>

        <section className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-lg">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Dashboard</p>
              <h2 className="text-2xl font-semibold text-white">Sesi Lari</h2>
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-slate-900/70 px-4 py-2 text-sm text-slate-300 md:flex">
              <Activity className="h-4 w-4 text-lime-400" />
              Live data Supabase
            </div>
          </div>
          <RunTable runs={runs} loading={loading} onEdit={openEditModal} onDelete={handleDelete} />
        </section>
      </div>

      <Modal open={modalOpen} onClose={closeModal} title={editRun ? "Edit Sesi Lari" : "Tambah Sesi Baru"}>
        <RunForm
          draft={draft}
          onChange={setDraft}
          onSubmit={handleSubmit}
          onClose={closeModal}
          saving={saving}
          computedPace={formatPace(draft.distance, draft.duration)}
        />
      </Modal>
    </main>
  );
}
