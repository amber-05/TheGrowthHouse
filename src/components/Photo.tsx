import Image from "next/image";
import type { PhotoSlot } from "@/config/photos";
import { resolvePhoto } from "@/lib/content";

/** A photography slot from src/config/photos.ts, or the replacement an admin chose for it. */
export default async function Photo({
  slot,
  className = "",
  sizes = "(min-width: 960px) 45vw, 100vw",
  priority = false,
}: {
  slot: PhotoSlot;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const p = await resolvePhoto(slot);
  return (
    <div className={`photo ${className}`} data-slot={slot}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} style={{ objectPosition: p.position }} />
    </div>
  );
}
