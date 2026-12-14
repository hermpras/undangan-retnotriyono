"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, HelpCircle, MessageSquareHeart, Send, XCircle } from "lucide-react";
import type { AttendanceStatus, WishItem } from "@/app/api/wishes/route";

const LOCAL_STORAGE_KEY = "undangan_ratri_wishes_v1";

const ATTENDANCE_LABELS: Record<
  AttendanceStatus,
  { label: string; badgeClass: string; icon: typeof CheckCircle2 }
> = {
  hadir: {
    label: "Hadir",
    badgeClass: "bg-[#0e2a26]/10 text-[#0e2a26] border-[#0e2a26]/20",
    icon: CheckCircle2,
  },
  ragu: {
    label: "Masih Ragu",
    badgeClass: "bg-[#c5a059]/15 text-[#7a5b21] border-[#c5a059]/35",
    icon: HelpCircle,
  },
  tidak_hadir: {
    label: "Tidak Hadir",
    badgeClass: "bg-stone-200/70 text-stone-600 border-stone-300",
    icon: XCircle,
  },
};

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Baru saja";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function WishesSection({ initialGuestName }: { initialGuestName: string }) {
  const prefillName =
    initialGuestName && initialGuestName !== "Penerima Undangan" && initialGuestName !== "Tamu Undangan"
      ? initialGuestName
      : "";

  const [name, setName] = useState(prefillName);
  const [attendance, setAttendance] = useState<AttendanceStatus>("hadir");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (prefillName && !name) {
      setName(prefillName);
    }
  }, [prefillName, name]);

  useEffect(() => {
    let active = true;
    async function loadWishes() {
      try {
        const res = await fetch("/api/wishes", { cache: "no-store" });
        const data = await res.json();
        const serverWishes: WishItem[] = Array.isArray(data.wishes) ? data.wishes : [];

        // Merge with locally cached wishes when running without external DB
        let localWishes: WishItem[] = [];
        if (data.mode !== "supabase") {
          try {
            const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (raw) localWishes = JSON.parse(raw) as WishItem[];
          } catch {
            // ignore storage errors
          }
        }

        const mergedMap = new Map<string, WishItem>();
        [...serverWishes, ...localWishes].forEach((w) => mergedMap.set(w.id, w));
        const merged = Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        if (active) setWishes(merged);
      } catch {
        // ignore load error
      } finally {
        if (active) setLoading(false);
      }
    }
    loadWishes();
    return () => {
      active = false;
    };
  }, []);

  const summary = wishes.reduce(
    (acc, w) => {
      if (w.attendance === "hadir") acc.hadir += 1;
      else if (w.attendance === "ragu") acc.ragu += 1;
      else acc.tidak_hadir += 1;
      return acc;
    },
    { hadir: 0, ragu: 0, tidak_hadir: 0 }
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !message.trim()) {
      setFeedback({ type: "err", text: "Mohon isi nama dan ucapan doa Anda." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attendance,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal mengirim ucapan." });
        return;
      }

      const newWish = data.wish as WishItem;
      const updated = [newWish, ...wishes];
      setWishes(updated);

      if (data.mode !== "supabase") {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated.slice(0, 50)));
        } catch {
          // ignore storage errors
        }
      }

      setMessage("");
      setFeedback({
        type: "ok",
        text: "Terima kasih! Konfirmasi kehadiran dan doa restu Anda telah kami terima.",
      });
    } catch {
      setFeedback({ type: "err", text: "Terjadi gangguan jaringan. Silakan coba lagi." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full space-y-6">
      {/* Attendance Summary Pills */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-[#0e2a26]/15 bg-white/85 px-3 py-3 text-center shadow-xs">
          <div className="font-serif text-2xl font-semibold text-[#0e2a26]">{summary.hadir}</div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#5a6560]">Hadir</div>
        </div>
        <div className="rounded-2xl border border-[#c5a059]/30 bg-white/85 px-3 py-3 text-center shadow-xs">
          <div className="font-serif text-2xl font-semibold text-[#9c7938]">{summary.ragu}</div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#5a6560]">Ragu</div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white/85 px-3 py-3 text-center shadow-xs">
          <div className="font-serif text-2xl font-semibold text-stone-600">{summary.tidak_hadir}</div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#5a6560]">Berhalangan</div>
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="gold-border-card rounded-3xl bg-white/90 p-5 sm:p-6 backdrop-blur-sm space-y-4 text-left"
      >
        <div>
          <label
            htmlFor="guest-name"
            className="block text-xs font-semibold uppercase tracking-widest text-[#0e2a26] mb-1.5"
          >
            Nama Lengkap
          </label>
          <input
            id="guest-name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Budi Santoso & Keluarga"
            className="w-full rounded-xl border border-[#c5a059]/35 bg-[#faf7f2]/70 px-4 py-2.5 text-sm text-[#1f2421] placeholder:text-[#5a6560]/60 focus:border-[#0e2a26] focus:bg-white focus:outline-none transition"
          />
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#0e2a26] mb-1.5">
            Konfirmasi Kehadiran
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { value: "hadir", label: "Hadir" },
                { value: "ragu", label: "Masih Ragu" },
                { value: "tidak_hadir", label: "Tidak Hadir" },
              ] as const
            ).map((opt) => {
              const active = attendance === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAttendance(opt.value)}
                  className={`rounded-xl border px-2.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-[#0e2a26] bg-[#0e2a26] text-[#faf7f2] shadow-sm"
                      : "border-[#c5a059]/30 bg-[#faf7f2]/60 text-[#1f2421] hover:border-[#c5a059]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="guest-message"
            className="block text-xs font-semibold uppercase tracking-widest text-[#0e2a26] mb-1.5"
          >
            Ucapan &amp; Doa Restu
          </label>
          <textarea
            id="guest-message"
            required
            rows={4}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan doa terbaik Anda untuk Retno & Triyono..."
            className="w-full rounded-xl border border-[#c5a059]/35 bg-[#faf7f2]/70 px-4 py-2.5 text-sm text-[#1f2421] placeholder:text-[#5a6560]/60 focus:border-[#0e2a26] focus:bg-white focus:outline-none transition resize-none"
          />
        </div>

        {feedback && (
          <div
            className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
              feedback.type === "ok"
                ? "bg-[#0e2a26]/10 text-[#0e2a26] border border-[#0e2a26]/20"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {feedback.text}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0e2a26] px-6 py-3 text-sm font-medium tracking-wide text-[#faf7f2] shadow-md transition hover:bg-[#163f39] disabled:opacity-60 cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#e2cb98]" />
          {submitting ? "Mengirim..." : "Kirim Ucapan & RSVP"}
        </button>
      </form>

      {/* Wishes List */}
      <div className="space-y-3 text-left">
        <div className="flex items-center justify-between px-1">
          <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-[#0e2a26]">
            <MessageSquareHeart className="w-4 h-4 text-[#c5a059]" />
            Ucapan &amp; Doa ({wishes.length})
          </h3>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#c5a059]/20 bg-white/60 p-6 text-center text-xs text-[#5a6560]">
            Memuat ucapan tamu...
          </div>
        ) : wishes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#c5a059]/40 bg-white/55 p-6 text-center text-xs text-[#5a6560]">
            Belum ada ucapan. Jadilah yang pertama mengirimkan doa restu untuk kedua mempelai.
          </div>
        ) : (
          <div className="max-h-96 space-y-3 overflow-y-auto pr-1">
            {wishes.map((wish) => {
              const meta = ATTENDANCE_LABELS[wish.attendance];
              const Icon = meta.icon;
              return (
                <div
                  key={wish.id}
                  className="rounded-2xl border border-[#c5a059]/25 bg-white/85 p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#0e2a26]">{wish.name}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                    >
                      <Icon className="w-3 h-3" />
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#1f2421] whitespace-pre-line">
                    {wish.message}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1 text-[11px] text-[#5a6560]">
                    <Clock className="w-3 h-3" />
                    {formatRelativeTime(wish.createdAt)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
