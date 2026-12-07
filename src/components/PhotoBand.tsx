import Photo from "./Photo";
import Reveal from "./Reveal";
import type { PhotoSlot } from "@/config/photos";

/** A row of photographs under a short heading. */
export default function PhotoBand({
  eyebrow,
  title,
  slots,
}: {
  eyebrow: string;
  title: React.ReactNode;
  slots: PhotoSlot[];
}) {
  return (
    <section className="section section--tight" aria-label={eyebrow}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h-xl section-title">{title}</h2>
          <div className="photoband">
            {slots.map((s) => (
              <Photo key={s} slot={s} sizes="(min-width: 960px) 25vw, 50vw" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
