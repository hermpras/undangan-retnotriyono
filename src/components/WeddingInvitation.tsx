"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CalendarPlus,
  Clock,
  Disc3,
  Heart,
  Home,
  Info,
  MapPin,
  MessageCircleHeart,
  Navigation,
  Pause,
  Play,
  Sparkles,
  Users,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { Countdown } from "./Countdown";
import { WishesSection } from "./WishesSection";
import { BotanicalCorner, GoldDivider, MonogramCrest } from "./Ornaments";

interface WeddingInvitationProps {
  guestName: string;
}

export function WeddingInvitation({ guestName }: WeddingInvitationProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize Audio element cleanly
  useEffect(() => {
    const audio = new Audio(WEDDING_DATA.audio.src);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Lock page scroll while Cover Gate is displayed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  // Intersection Observer for luxury reveal animations
  useEffect(() => {
    if (!isOpened) return;

    const elements = document.querySelectorAll(".reveal-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.14 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  // Track scroll position for "Back to Top" button
  useEffect(() => {
    function onScroll() {
      setShowTopBtn(window.scrollY > 360);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll ("Read Mode") handler
  useEffect(() => {
    if (!autoScroll) {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
      }
      return;
    }

    autoScrollRef.current = setInterval(() => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setAutoScroll(false);
        return;
      }
      window.scrollBy({ top: 140, behavior: "smooth" });
    }, 1500);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
      }
    };
  }, [autoScroll]);

  async function handleOpenInvitation() {
    setIsOpened(true);
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        // User can start playback anytime via floating music button
        setIsPlaying(false);
      }
    }
  }

  async function toggleMusic() {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }

  function scrollToSection(id: string) {
    setAutoScroll(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#091c19] flex justify-center">
      {/* Subtle Ambient Emerald Backdrop for Desktop Viewports */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, rgba(197, 160, 89, 0.14), transparent 52%), radial-gradient(circle at 15% 85%, rgba(27, 67, 62, 0.45), transparent 55%)",
        }}
        aria-hidden="true"
      />

      {/* ==================== 1. FULLSCREEN COVER / GATE ==================== */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpened
            ? "pointer-events-none -translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        {/* Dark emerald luxury backdrop */}
        <div className="absolute inset-0 bg-[#091c19]">
          <img
            src={WEDDING_DATA.images.cover}
            alt=""
            className="h-full w-full object-cover opacity-20 blur-md scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#091c19]/85 via-[#0e2a26]/80 to-[#091c19]/95" />
        </div>

        {/* Centered Invitation Envelope Card */}
        <div className="relative z-10 mx-4 w-full max-w-[430px] overflow-hidden rounded-[2rem] border border-[#c5a059]/45 paper-surface px-6 py-9 text-center shadow-[0_32px_80px_-16px_rgba(0,0,0,0.65)]">
          <BotanicalCorner position="top-left" />
          <BotanicalCorner position="top-right" />
          <BotanicalCorner position="bottom-left" />
          <BotanicalCorner position="bottom-right" />

          <div className="relative z-10 flex flex-col items-center">
            <p className="font-serif text-xs font-semibold uppercase tracking-[0.34em] text-[#9c7938]">
              The Wedding Of
            </p>

            <h1 className="mt-2 font-script text-5xl sm:text-[3.4rem] leading-tight text-[#0e2a26]">
              {WEDDING_DATA.bride.shortName}{" "}
              <span className="text-3xl text-[#c5a059]">&amp;</span>{" "}
              {WEDDING_DATA.groom.shortName}
            </h1>

            {/* Luxury Arched Couple Photo Frame */}
            <div className="relative my-5 w-48 sm:w-52">
              <div className="absolute -inset-2 rounded-t-full rounded-b-3xl border border-[#c5a059]/45 pointer-events-none" />
              <div className="overflow-hidden rounded-t-full rounded-b-3xl border-2 border-[#c5a059]/70 bg-[#0e2a26]/10 shadow-xl aspect-[4/5]">
                <img
                  src={WEDDING_DATA.images.cover}
                  alt={WEDDING_DATA.shortTitle}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <p className="font-serif text-sm tracking-widest uppercase text-[#5a6560]">
              {WEDDING_DATA.dateDisplayHero}
            </p>

            {/* Guest Personalization Box */}
            <div className="mt-5 w-full rounded-2xl border border-[#c5a059]/35 bg-white/80 px-4 py-3.5 backdrop-blur-xs shadow-xs">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#5a6560]">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#0e2a26] break-words">
                {guestName}
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0e2a26] px-8 py-3.5 text-sm font-medium tracking-wide text-[#faf7f2] shadow-[0_12px_28px_-8px_rgba(14,42,38,0.65)] transition hover:bg-[#173e38] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-[#e2cb98]" />
              Buka Undangan
            </button>
          </div>
        </div>
      </div>

      {/* ==================== 2. MAIN INVITATION COLUMN ==================== */}
      <main className="relative z-10 w-full min-w-0 max-w-[520px] min-h-screen overflow-x-hidden paper-surface shadow-[0_0_90px_rgba(0,0,0,0.45)] pb-28">
        {/* Continuous Hairline Frame Accent */}
        <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[2rem] border border-[#c5a059]/25" />

        {/* ---------- SECTION A: HERO & COUNTDOWN ---------- */}
        <section
          id="section-cover"
          className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-10 pb-24 text-center overflow-hidden"
        >
          <BotanicalCorner position="top-left" />
          <BotanicalCorner position="top-right" />

          <div className="relative z-10 w-full flex flex-col items-center">
            <MonogramCrest className="mb-3" />

            <p className="font-serif text-xs font-semibold uppercase tracking-[0.35em] text-[#9c7938]">
              Undangan Pernikahan
            </p>

            {/* Framed Cover Photo */}
            <div className="relative my-4 w-52 sm:w-60">
              <div className="absolute -inset-2.5 rounded-t-full rounded-b-[2rem] border border-[#c5a059]/45" />
              <div className="overflow-hidden rounded-t-full rounded-b-[2rem] border-2 border-[#c5a059]/80 shadow-[0_20px_50px_-15px_rgba(14,42,38,0.35)] aspect-[4/5]">
                <img
                  src={WEDDING_DATA.images.cover}
                  alt={WEDDING_DATA.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <h2 className="font-script text-5xl sm:text-6xl text-[#0e2a26] leading-tight">
              {WEDDING_DATA.bride.shortName}{" "}
              <span className="text-3xl sm:text-4xl text-[#c5a059]">&amp;</span>{" "}
              {WEDDING_DATA.groom.shortName}
            </h2>

            <p className="mt-1.5 font-serif text-lg italic text-[#5a6560]">
              {WEDDING_DATA.dateDisplayHero}
            </p>

            <GoldDivider className="my-3.5" />

            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#5a6560]">
              Menuju Hari Bahagia
            </p>

            <Countdown targetISO={WEDDING_DATA.eventISOStart} />

            <button
              type="button"
              onClick={() => scrollToSection("section-couple")}
              aria-label="Gulir ke profil mempelai"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a059]/45 bg-white/80 text-[#0e2a26] shadow-sm animate-gentle-float cursor-pointer hover:bg-[#0e2a26] hover:text-[#faf7f2] transition"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* ---------- SECTION B: MEMPELAI (COUPLE) ---------- */}
        <section
          id="section-couple"
          className="reveal-section relative px-6 py-16 text-center"
        >
          <div className="mx-auto max-w-md space-y-4">
            <p className="font-script text-3xl text-[#9c7938]">
              {WEDDING_DATA.copy.greeting}
            </p>
            <p className="text-sm leading-relaxed text-[#5a6560]">
              {WEDDING_DATA.copy.intro}
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {/* Bride Card */}
            <div className="gold-border-card rounded-3xl bg-white/80 px-6 py-8 backdrop-blur-xs">
              <div className="mx-auto mb-5 w-40 h-48 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#c5a059]/70 shadow-md">
                <img
                  src={WEDDING_DATA.images.bride}
                  alt={WEDDING_DATA.bride.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9c7938]">
                Mempelai Wanita
              </p>
              <h3 className="mt-1.5 font-script text-4xl text-[#0e2a26]">
                {WEDDING_DATA.bride.fullName}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5a6560]">
                {WEDDING_DATA.bride.parents}
              </p>
              <div className="mx-auto my-3 h-px w-12 bg-[#c5a059]/35" />
              <p className="inline-flex items-start justify-center gap-1.5 text-xs leading-relaxed text-[#5a6560]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9c7938]" />
                <span>{WEDDING_DATA.bride.address}</span>
              </p>
            </div>

            {/* Ampersand Connector */}
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-[#c5a059]/40" />
              <span className="font-serif text-3xl italic text-[#c5a059]">&amp;</span>
              <span className="h-px w-16 bg-[#c5a059]/40" />
            </div>

            {/* Groom Card */}
            <div className="gold-border-card rounded-3xl bg-white/80 px-6 py-8 backdrop-blur-xs">
              <div className="mx-auto mb-5 w-40 h-48 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#c5a059]/70 shadow-md">
                <img
                  src={WEDDING_DATA.images.groom}
                  alt={WEDDING_DATA.groom.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9c7938]">
                Mempelai Pria
              </p>
              <h3 className="mt-1.5 font-script text-4xl text-[#0e2a26]">
                {WEDDING_DATA.groom.fullName}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5a6560]">
                {WEDDING_DATA.groom.parents}
              </p>
              <div className="mx-auto my-3 h-px w-12 bg-[#c5a059]/35" />
              <p className="inline-flex items-start justify-center gap-1.5 text-xs leading-relaxed text-[#5a6560]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9c7938]" />
                <span>{WEDDING_DATA.groom.address}</span>
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs sm:text-sm leading-relaxed text-[#5a6560] max-w-md mx-auto">
            {WEDDING_DATA.copy.hope}
          </p>
        </section>

        {/* ---------- SECTION C: SAVE THE DATE & MAPS ---------- */}
        <section
          id="section-event"
          className="relative px-6 py-16 text-center"
        >
          <div className="reveal-section">
            <p className="font-serif text-xs font-semibold uppercase tracking-[0.34em] text-[#9c7938]">
              Save The Date
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0e2a26]">
              Waktu &amp; Tempat
            </h2>

            <GoldDivider />

            <div className="gold-border-card rounded-3xl bg-[#0e2a26] p-6 sm:p-8 text-[#faf7f2] shadow-xl relative overflow-hidden">
            <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#c5a059]/12 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-[#c5a059]/10 blur-2xl" />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a059]/40 bg-[#c5a059]/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#e2cb98]">
                <Sparkles className="h-3 w-3" />
                Rangkaian Acara
              </div>

              <h3 className="font-script text-4xl text-[#e2cb98]">
                {WEDDING_DATA.eventName}
              </h3>

              <div className="space-y-2 border-y border-[#c5a059]/25 py-5 text-sm">
                <p className="font-serif text-xl font-semibold tracking-wide text-white">
                  {WEDDING_DATA.dateDisplayCard}
                </p>
                <p className="inline-flex items-center justify-center gap-2 text-[#e2cb98]">
                  <Clock className="h-4 w-4" />
                  Pukul {WEDDING_DATA.timeDisplay}
                </p>
                <div className="pt-2">
                  <p className="inline-flex items-center justify-center gap-1.5 font-semibold text-white">
                    <MapPin className="h-4 w-4 text-[#c5a059] shrink-0" />
                    {WEDDING_DATA.venueName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#faf7f2]/75">
                    {WEDDING_DATA.venueSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={WEDDING_DATA.googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c5a059]/60 bg-[#c5a059] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#091c19] transition hover:bg-[#e2cb98]"
                >
                  <CalendarPlus className="h-4 w-4" />
                  Ingatkan di Calendar
                </a>
                <a
                  href={WEDDING_DATA.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#faf7f2]/30 bg-white/10 px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:bg-white/20"
                >
                  <Navigation className="h-4 w-4 text-[#e2cb98]" />
                  Buka Google Maps
                </a>
              </div>
            </div>
          </div>
          </div>

          {/* Embedded Google Maps Card (kept outside CSS transform layers for crisp mobile DPR rendering) */}
          <div className="mt-6 gold-border-card rounded-3xl bg-white p-2.5 sm:p-3 text-left">
            <div className="h-[300px] sm:h-[340px] w-full rounded-2xl bg-[#efe9dc]">
              {isOpened && (
                <iframe
                  title={`Peta Lokasi ${WEDDING_DATA.venueName}`}
                  src={WEDDING_DATA.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, width: "100%", height: "100%" }}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block rounded-2xl"
                  allowFullScreen
                />
              )}
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3 px-1.5 pb-1">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#0e2a26]">
                  {WEDDING_DATA.venueName}
                </p>
                <p className="truncate text-[11px] text-[#5a6560]">
                  {WEDDING_DATA.venueSubtitle}
                </p>
              </div>
              <a
                href={WEDDING_DATA.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#0e2a26] px-3.5 py-1.5 text-[11px] font-medium text-[#faf7f2] transition hover:bg-[#173e38]"
              >
                <Navigation className="h-3 w-3 text-[#e2cb98]" />
                Rute
              </a>
            </div>
          </div>

          {/* Polite Attendance Notice */}
          <div className="mt-6 gold-border-card rounded-2xl bg-white/80 px-5 py-4 text-center backdrop-blur-xs">
            <div className="inline-flex items-center justify-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9c7938]">
              <Info className="h-3.5 w-3.5" />
              <span>Catatan</span>
            </div>
            <p className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] leading-relaxed text-[#0e2a26]">
              {WEDDING_DATA.copy.homeNotice}
            </p>
          </div>
        </section>

        {/* ---------- SECTION D: RSVP & UCAPAN ---------- */}
        <section
          id="section-wishes"
          className="reveal-section relative px-6 py-16 text-center"
        >
          <p className="font-serif text-xs font-semibold uppercase tracking-[0.34em] text-[#9c7938]">
            RSVP &amp; Wishes
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0e2a26]">
            Kirim Ucapan &amp; Doa
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5a6560]">
            Konfirmasikan kehadiran dan tuliskan doa restu terbaik Anda
          </p>

          <GoldDivider />

          <WishesSection initialGuestName={guestName} />
        </section>

        {/* ---------- SECTION E: CLOSING ---------- */}
        <section className="reveal-section relative px-6 pt-10 pb-14 text-center">
          <div className="gold-border-card rounded-3xl bg-white/75 px-6 py-10 backdrop-blur-xs">
            <MonogramCrest className="mb-4" />
            <p className="text-sm text-[#5a6560]">{WEDDING_DATA.copy.closingLead}</p>
            <h3 className="mt-2 font-script text-4xl text-[#0e2a26]">
              {WEDDING_DATA.copy.closingThanks}
            </h3>

            <GoldDivider />

            <p className="text-xs uppercase tracking-[0.22em] text-[#5a6560]">
              {WEDDING_DATA.copy.closingRegard}
            </p>
            <p className="mt-2 font-script text-4xl text-[#9c7938]">
              {WEDDING_DATA.shortTitle}
            </p>

            <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-[#5a6560]/80">
              <Heart className="h-3 w-3 text-[#c5a059] fill-[#c5a059]" />
              <span>03 . 01 . 2027</span>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 3. FLOATING LUXURY CONTROLS ==================== */}
      {isOpened && (
        <>
          {/* Right Floating Music & Utility Stack */}
          <div className="fixed right-3 bottom-20 sm:right-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-40 flex flex-col gap-2">
            <button
              type="button"
              onClick={toggleMusic}
              title={isPlaying ? "Jeda Musik" : "Putar Musik"}
              aria-label={isPlaying ? "Jeda Musik" : "Putar Musik"}
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#c5a059]/60 bg-[#0e2a26]/95 text-[#e2cb98] shadow-lg backdrop-blur-md transition hover:scale-105 cursor-pointer"
            >
              <Disc3 className={`h-5 w-5 ${isPlaying ? "animate-slow-spin" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => setAutoScroll((prev) => !prev)}
              title={autoScroll ? "Hentikan Auto-Scroll" : "Mode Baca Otomatis"}
              aria-label={autoScroll ? "Hentikan Auto-Scroll" : "Mode Baca Otomatis"}
              className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition hover:scale-105 cursor-pointer ${
                autoScroll
                  ? "border-[#c5a059] bg-[#c5a059] text-[#091c19]"
                  : "border-[#c5a059]/50 bg-white/90 text-[#0e2a26]"
              }`}
            >
              {autoScroll ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>

            {showTopBtn && (
              <button
                type="button"
                onClick={() => {
                  setAutoScroll(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                title="Kembali ke Atas"
                aria-label="Kembali ke Atas"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#c5a059]/50 bg-white/90 text-[#0e2a26] shadow-lg backdrop-blur-md transition hover:scale-105 cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Bottom Floating Glass Dock */}
          <nav
            aria-label="Navigasi Undangan"
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[380px] rounded-full border border-[#c5a059]/45 bg-[#0e2a26]/92 px-3 py-2 text-[#faf7f2] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            <ul className="grid grid-cols-4 gap-1 text-[11px] font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("section-cover")}
                  className="flex w-full flex-col items-center gap-0.5 rounded-full py-1 text-[#faf7f2]/85 hover:text-[#e2cb98] transition cursor-pointer"
                >
                  <Home className="h-4 w-4" />
                  <span>Beranda</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("section-couple")}
                  className="flex w-full flex-col items-center gap-0.5 rounded-full py-1 text-[#faf7f2]/85 hover:text-[#e2cb98] transition cursor-pointer"
                >
                  <Users className="h-4 w-4" />
                  <span>Mempelai</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("section-event")}
                  className="flex w-full flex-col items-center gap-0.5 rounded-full py-1 text-[#faf7f2]/85 hover:text-[#e2cb98] transition cursor-pointer"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Acara</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("section-wishes")}
                  className="flex w-full flex-col items-center gap-0.5 rounded-full py-1 text-[#faf7f2]/85 hover:text-[#e2cb98] transition cursor-pointer"
                >
                  <MessageCircleHeart className="h-4 w-4" />
                  <span>Ucapan</span>
                </button>
              </li>
            </ul>
          </nav>
        </>
      )}
    </div>
  );
}
