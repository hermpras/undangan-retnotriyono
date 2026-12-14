import { WeddingInvitation } from "@/components/WeddingInvitation";

interface PageProps {
  searchParams: Promise<{ to?: string | string[] }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawTo = Array.isArray(params.to) ? params.to[0] : params.to;
  const guestName = rawTo?.trim() || "Tamu Undangan";

  return <WeddingInvitation guestName={guestName} />;
}
