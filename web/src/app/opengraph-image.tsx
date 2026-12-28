import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Sidequest Biz: find the business that fits who you are";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Free quiz · about 10 minutes · no signup",
    title: "What business should you start?",
    body: "Find your founder type and the businesses you'd actually enjoy running.",
  });
}
