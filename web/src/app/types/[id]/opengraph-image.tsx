import { notFound } from "next/navigation";
import { ARCHETYPES } from "find-my-business-engine";
import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "A Sidequest Biz founder type";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ARCHETYPES.map((a) => ({ id: a.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const type = ARCHETYPES.find((a) => a.id === id);
  if (!type) notFound();
  return ogCard({
    kicker: "Which founder type are you?",
    emoji: type.emoji,
    title: type.name,
    body: type.tagline,
  });
}
