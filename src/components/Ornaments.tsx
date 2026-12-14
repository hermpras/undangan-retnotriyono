import React from "react";

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-5 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent via-[#c5a059]/60 to-[#c5a059]" />
      <svg
        width="24"
        height="16"
        viewBox="0 0 24 16"
        fill="none"
        className="text-[#c5a059]"
      >
        <path
          d="M12 1L14.5 6.5L21 8L14.5 9.5L12 15L9.5 9.5L3 8L9.5 6.5L12 1Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.16"
        />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent via-[#c5a059]/60 to-[#c5a059]" />
    </div>
  );
}

export function BotanicalCorner({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const transformClass = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 -scale-x-100",
    "bottom-left": "bottom-0 left-0 -scale-y-100",
    "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
  }[position];

  return (
    <svg
      width="112"
      height="112"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${transformClass} opacity-65`}
    >
      <path
        d="M8 8C34 8 54 14 70 28C52 30 36 24 22 14C28 32 30 50 22 68C12 50 8 30 8 8Z"
        stroke="#C5A059"
        strokeWidth="1"
        fill="#C5A059"
        fillOpacity="0.09"
      />
      <path
        d="M8 8C8 36 16 62 34 82"
        stroke="#0E2A26"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M8 8C36 8 62 16 82 34"
        stroke="#0E2A26"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M44 16C52 10 64 11 72 17C64 23 52 23 44 16Z"
        stroke="#0E2A26"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        fill="#0E2A26"
        fillOpacity="0.08"
      />
      <path
        d="M16 44C10 52 11 64 17 72C23 64 23 52 16 44Z"
        stroke="#0E2A26"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        fill="#0E2A26"
        fillOpacity="0.08"
      />
      <circle cx="90" cy="40" r="1.8" fill="#C5A059" fillOpacity="0.6" />
      <circle cx="40" cy="90" r="1.8" fill="#C5A059" fillOpacity="0.6" />
    </svg>
  );
}

export function MonogramCrest({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#c5a059]/60 bg-[#0e2a26]/5 shadow-inner">
        <div className="absolute inset-1 rounded-full border border-[#c5a059]/35" />
        <span className="font-serif text-base font-semibold tracking-widest text-[#0e2a26]">
          R<span className="mx-0.5 text-[#c5a059]">&amp;</span>T
        </span>
      </div>
    </div>
  );
}
