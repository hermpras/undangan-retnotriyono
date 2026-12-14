import { NextRequest, NextResponse } from "next/server";

export type AttendanceStatus = "hadir" | "ragu" | "tidak_hadir";

export interface WishItem {
  id: string;
  name: string;
  attendance: AttendanceStatus;
  message: string;
  createdAt: string;
}

// In-memory fallback for local preview before Supabase env vars are configured.
const memoryStore: WishItem[] = [];

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function hasSupabase(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

function summarize(wishes: WishItem[]) {
  return wishes.reduce(
    (acc, item) => {
      if (item.attendance === "hadir") acc.hadir += 1;
      else if (item.attendance === "ragu") acc.ragu += 1;
      else acc.tidak_hadir += 1;
      return acc;
    },
    { hadir: 0, ragu: 0, tidak_hadir: 0 }
  );
}

export async function GET() {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/wishes?select=*&order=created_at.desc&limit=100`,
        {
          headers: {
            apikey: SUPABASE_KEY!,
            Authorization: `Bearer ${SUPABASE_KEY}`,
          },
          cache: "no-store",
        }
      );

      if (res.ok) {
        const rows = (await res.json()) as Array<{
          id: string | number;
          name: string;
          attendance: AttendanceStatus;
          message: string;
          created_at: string;
        }>;
        const wishes: WishItem[] = rows.map((r) => ({
          id: String(r.id),
          name: r.name,
          attendance: r.attendance,
          message: r.message,
          createdAt: r.created_at,
        }));
        return NextResponse.json({
          mode: "supabase",
          wishes,
          summary: summarize(wishes),
        });
      }
    } catch {
      // Fall through to memory store if Supabase request fails
    }
  }

  return NextResponse.json({
    mode: "memory",
    wishes: memoryStore,
    summary: summarize(memoryStore),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim().slice(0, 80);
    const message = String(body.message ?? "").trim().slice(0, 1000);
    const attendanceRaw = String(body.attendance ?? "hadir");

    if (!name || !message) {
      return NextResponse.json(
        { error: "Nama dan ucapan wajib diisi." },
        { status: 400 }
      );
    }

    const attendance: AttendanceStatus =
      attendanceRaw === "ragu" || attendanceRaw === "tidak_hadir"
        ? attendanceRaw
        : "hadir";

    if (hasSupabase()) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/wishes`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY!,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          name,
          attendance,
          message,
        }),
      });

      if (res.ok) {
        const inserted = (await res.json()) as Array<{
          id: string | number;
          name: string;
          attendance: AttendanceStatus;
          message: string;
          created_at: string;
        }>;
        const row = inserted[0];
        const wish: WishItem = {
          id: String(row.id),
          name: row.name,
          attendance: row.attendance,
          message: row.message,
          createdAt: row.created_at,
        };
        return NextResponse.json({ mode: "supabase", wish }, { status: 201 });
      }
    }

    const wish: WishItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      attendance,
      message,
      createdAt: new Date().toISOString(),
    };
    memoryStore.unshift(wish);

    return NextResponse.json({ mode: "memory", wish }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
