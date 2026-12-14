"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function Countdown({ targetISO }: { targetISO: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetISO));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetISO]);

  const items = [
    { label: "Hari", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Jam", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Menit", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Detik", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div className="w-full max-w-sm mx-auto">
      {timeLeft?.isPast ? (
        <div className="rounded-2xl border border-[#c5a059]/40 bg-[#0e2a26] px-5 py-3 text-center text-[#faf7f2] shadow-lg">
          <p className="font-serif text-lg tracking-wide text-[#e2cb98]">
            Acara Sedang Berlangsung / Telah Terlaksana
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-[#c5a059]/35 bg-[#0e2a26] px-2 py-3.5 text-center shadow-[0_12px_28px_-12px_rgba(14,42,38,0.45)]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e2cb98]/70 to-transparent" />
              <div className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#faf7f2] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#e2cb98]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
