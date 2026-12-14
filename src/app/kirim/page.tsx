"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, ExternalLink, MessageCircle, Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { GoldDivider, MonogramCrest } from "@/components/Ornaments";

export default function GuestLinkGeneratorPage() {
  const [baseUrl, setBaseUrl] = useState("https://domain-anda.com");
  const [guestInput, setGuestInput] = useState(
    "Bapak/Ibu Budi Santoso\nSaudari Rina & Pasangan\nKeluarga Besar Pondok Klaten"
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  const guestList = guestInput
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  function buildUrl(name: string): string {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    return `${cleanBase}/?to=${encodeURIComponent(name)}`;
  }

  function buildWhatsAppMessage(name: string): string {
    const link = buildUrl(name);
    return `Assalamualaikum Wr. Wb.

Kepada Yth.
*${name}*

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:

*${WEDDING_DATA.bride.fullName} & ${WEDDING_DATA.groom.fullName}*
📅 ${WEDDING_DATA.dateDisplayCard}
⏰ Pukul ${WEDDING_DATA.timeDisplay}
📍 ${WEDDING_DATA.venueName}

Berikut tautan undangan digital kami:
${link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.

Wassalamualaikum Wr. Wb.
Hormat kami,
*${WEDDING_DATA.shortTitle}*`;
  }

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="min-h-screen bg-[#091c19] px-4 py-10 flex justify-center">
      <div className="w-full max-w-2xl paper-surface rounded-[2rem] border border-[#c5a059]/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a059]/40 bg-white/80 px-4 py-2 text-xs font-medium text-[#0e2a26] hover:bg-[#0e2a26] hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Lihat Undangan
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0e2a26] px-3 py-1 text-[11px] font-medium text-[#e2cb98]">
            <Sparkles className="h-3 w-3" />
            Generator Tamu
          </span>
        </div>

        <div className="mt-6 text-center">
          <MonogramCrest className="mb-3" />
          <h1 className="font-serif text-3xl font-semibold text-[#0e2a26]">
            Generator Link Undangan
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#5a6560]">
            Buat tautan personal &amp; pesan WhatsApp untuk setiap tamu undangan Anda.
          </p>
          <GoldDivider />
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="base-url"
              className="block text-xs font-semibold uppercase tracking-widest text-[#0e2a26] mb-1.5"
            >
              URL Domain Undangan
            </label>
            <input
              id="base-url"
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://retnotriyono.com"
              className="w-full rounded-xl border border-[#c5a059]/40 bg-white px-4 py-2.5 text-sm text-[#1f2421] focus:border-[#0e2a26] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="guest-list"
              className="block text-xs font-semibold uppercase tracking-widest text-[#0e2a26] mb-1.5"
            >
              Daftar Nama Tamu (1 nama per baris)
            </label>
            <textarea
              id="guest-list"
              rows={4}
              value={guestInput}
              onChange={(e) => setGuestInput(e.target.value)}
              placeholder="Masukkan satu nama tamu per baris..."
              className="w-full rounded-xl border border-[#c5a059]/40 bg-white px-4 py-3 text-sm text-[#1f2421] focus:border-[#0e2a26] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#0e2a26]">
            Daftar Tautan Siap Kirim ({guestList.length})
          </h2>

          {guestList.map((guest, idx) => {
            const url = buildUrl(guest);
            const waText = buildWhatsAppMessage(guest);
            const waHref = `https://wa.me/?text=${encodeURIComponent(waText)}`;
            const linkId = `link-${idx}`;
            const msgId = `msg-${idx}`;

            return (
              <div
                key={`${guest}-${idx}`}
                className="rounded-2xl border border-[#c5a059]/30 bg-white/90 p-4 shadow-xs space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-[#0e2a26]">{guest}</p>
                    <p className="text-xs text-[#5a6560] break-all mt-0.5">{url}</p>
                  </div>
                  <a
                    href={`/?to=${encodeURIComponent(guest)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9c7938] hover:text-[#0e2a26]"
                  >
                    Preview <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(linkId, url)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a059]/45 bg-[#faf7f2] px-3.5 py-1.5 text-xs font-medium text-[#0e2a26] hover:bg-[#c5a059]/15 transition cursor-pointer"
                  >
                    {copiedId === linkId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        Link Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Link
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyText(msgId, waText)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0e2a26]/20 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0e2a26] hover:bg-[#0e2a26]/5 transition cursor-pointer"
                  >
                    {copiedId === msgId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        Pesan Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Pesan WA
                      </>
                    )}
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0e2a26] px-4 py-1.5 text-xs font-medium text-[#faf7f2] hover:bg-[#173e38] transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#e2cb98]" />
                    Kirim WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
