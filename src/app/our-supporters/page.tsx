import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import SupporterGrid from "@/components/SupporterGrid";
import { SUPPORTERS } from "@/config/supporters";

export const metadata: Metadata = {
  title: "Our Supporters",
  description: "The founders and entrepreneurs connected with The Growth House. Hover over a logo to watch their story.",
  alternates: { canonical: "/our-supporters" },
  openGraph: { title: "Our Supporters — The Growth House", url: "/our-supporters" },
};

export default function OurSupporters() {
  return (
    <>
      <section className="page-hero page-hero--dark" aria-labelledby="h1">
        <div className="container page-hero__grid">
          <div className="page-hero__copy">
            <p className="eyebrow">Our Supporters</p>
            <h1 id="h1" className="h-display">
              The founders <em>behind the ecosystem.</em>
            </h1>
            <p className="lead">
              Meet the founders and entrepreneurs connected with The Growth House. Hover over a logo
              to hear their story in their own words.
            </p>
          </div>
          <Photo slot="supportersHero" className="page-hero__photo" sizes="(min-width: 900px) 45vw, 100vw" priority />
        </div>
      </section>

      <section className="section" aria-label="Supporters">
        <div className="container">
          <Reveal>
            <SupporterGrid items={SUPPORTERS} />
          </Reveal>
          <Reveal>
            <div className="btn-row" style={{ marginTop: "2.5rem" }}>
              <Link href="/founders-club#apply" className="btn">
                Join the Founders Club <Icon name="arrow" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
