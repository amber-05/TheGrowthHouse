import Link from "next/link";
import CompanyStrip from "@/components/CompanyStrip";
import Icon, { type IconName } from "@/components/Icon";
import Photo from "@/components/Photo";
import PhotoBand from "@/components/PhotoBand";
import Reveal from "@/components/Reveal";
import SupporterGrid from "@/components/SupporterGrid";
import type { PhotoSlot } from "@/config/photos";
import { SERVICES } from "@/config/services";
import { HOME_SUPPORTERS } from "@/config/supporters";

const WAYS: { href: string; photo: PhotoSlot; tag: string; title: string; text: string }[] = [
  {
    href: "/founders-club",
    photo: "foundersHero",
    tag: "For B2B founders",
    title: "Founders Club",
    text: "A practical peer network for leaders building and scaling ambitious businesses.",
  },
  {
    href: "/investors-club",
    photo: "investorsHero",
    tag: "For strategic capital",
    title: "Investors Club",
    text: "A more informed way to meet operators, understand businesses and start relevant conversations.",
  },
  {
    href: "/other-services",
    photo: "servicesHero",
    tag: "For business needs",
    title: "Other Services",
    text: "Specialist, hands-on support when your business needs more than a generic answer.",
  },
];

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "dialogue",
    title: "Commercial clarity",
    text: "Work through the business decisions that matter: growth plans, positioning, pricing, hiring and capital.",
  },
  {
    icon: "compass",
    title: "Operator-led guidance",
    text: "Get perspective from people who have run businesses themselves — practical insight, not theory.",
  },
  {
    icon: "intro",
    title: "Relevant introductions",
    text: "Meet people because there is a genuine commercial fit, not because you were added to a directory.",
  },
  {
    icon: "sprout",
    title: "Growth-ready foundations",
    text: "Strengthen the story, numbers and decisions behind your business before the next important conversation.",
  },
];

const PRINCIPLES = [
  { t: "Business first", d: "Every conversation starts with the commercial challenge in front of you." },
  { t: "Context before contact", d: "The right connection is more useful when both sides understand the opportunity." },
  { t: "Experience that transfers", d: "Practical lessons from operators who have navigated growth, pressure and change." },
];

const AUDIENCE = ["B2B founders", "Business owners", "Investors", "Specialist partners"];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">B2B growth ecosystem</p>
            <h1 id="hero-title" className="h-display">
              Build a business that is <em>ready to grow.</em>
            </h1>
            <p className="lead">
              The Growth House helps ambitious B2B businesses make better growth decisions — with
              operator-led guidance, specialist support and introductions that move the business forward.
            </p>
            <div className="btn-row">
              <Link href="/other-services#enquire" className="btn">
                Talk about your business <Icon name="arrow" size={18} />
              </Link>
              <Link href="/other-services" className="btn btn--ghost">Explore how we help</Link>
            </div>
            <Link href="/other-services#enquire" className="link-arrow">
              Request a business consultation <Icon name="arrow" size={18} />
            </Link>
            <ul className="hero__audience" aria-label="Who the community is for">
              {AUDIENCE.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <div className="hero__media">
            <Photo slot="heroMain" className="hero__main" sizes="(min-width: 900px) 50vw, 100vw" priority />
            <p className="hero__tagline">
              Think clearly.<br />Move decisively.
            </p>
            <Photo slot="heroSmall" className="hero__small" sizes="(min-width: 900px) 25vw, 50vw" priority />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="eco-title">
        <div className="container">
          <Reveal>
            <div className="section-intro section-intro--split">
              <div>
                <p className="eyebrow">Explore The Growth House</p>
                <h2 id="eco-title" className="h-xl">
                  The right support for the <em>next business decision.</em>
                </h2>
              </div>
              <p className="lead">
                Whether you are building, backing or solving a specific commercial challenge, begin
                with the part of our ecosystem that fits your business today.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="ways">
              {WAYS.map((w) => (
                <article key={w.href} className="way">
                  <Photo slot={w.photo} sizes="(min-width: 900px) 33vw, 100vw" />
                  <div className="way__body">
                    <span className="way__tag">{w.tag}</span>
                    <h3><Link href={w.href}>{w.title}</Link></h3>
                    <p>{w.text}</p>
                    <span className="way__cta" aria-hidden="true">Explore <Icon name="arrow" size={18} /></span>
                  </div>
                </article>
              ))}
            </div>
            <blockquote className="pullquote">
              <p>The right business partner brings clarity to the decision, not noise to the room.</p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="benefits-title">
        <div className="container">
          <Reveal>
            <div className="section-intro">
              <div>
                <p className="eyebrow">What businesses gain</p>
                <h2 id="benefits-title" className="h-xl" style={{ maxWidth: "26ch" }}>
                  Support built around the <em>work that moves a business.</em>
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="grid-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 60}>
                <article className="card">
                  <Icon name={b.icon} />
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="community-title">
        <div className="container community">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <h2 id="community-title" className="h-xl" style={{ marginTop: "1rem" }}>
              Serious support for <em>serious business decisions.</em>
            </h2>
            <p className="lead" style={{ marginTop: "1.5rem" }}>
              Growth rarely follows a straight line. We bring founders, investors and experienced
              operators together so businesses can get clear advice, capable support and meaningful
              connections when they need them.
            </p>
            <ul className="principles">
              {PRINCIPLES.map((p, i) => (
                <li key={p.t}>
                  <b>0{i + 1}</b>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="community__photos">
            <Photo slot="community1" sizes="(min-width: 900px) 25vw, 50vw" />
            <Photo slot="community2" sizes="(min-width: 900px) 25vw, 50vw" />
            <Photo slot="community3" sizes="(min-width: 900px) 25vw, 50vw" />
          </div>
        </div>
      </section>

      <PhotoBand
        eyebrow="Built for business"
        title={<>The right people around the <em>right table.</em></>}
        slots={["boardroom", "pitching", "investorMeeting", "networking"]}
      />

      <section className="section section--tint" aria-labelledby="services-title">
        <div className="container">
          <Reveal>
            <div className="section-intro section-intro--split">
              <div>
                <p className="eyebrow">Business services</p>
                <h2 id="services-title" className="h-xl">
                  Expertise for the work <em>in front of you.</em>
                </h2>
              </div>
              <p className="lead">
                Six focused services for businesses and investors that need experienced hands on a
                defined commercial challenge.
              </p>
            </div>
          </Reveal>
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 60}>
                <Link href={`/other-services?service=${s.id}#enquire`} className="card">
                  <Icon name={s.icon} />
                  <h3>{s.title}</h3>
                  <ul>
                    {s.points.slice(0, 2).map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <span className="card__cta">Enquire <Icon name="arrow" size={18} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="supporters-title">
        <div className="container">
          <Reveal>
            <div className="section-intro section-intro--split">
              <div>
                <p className="eyebrow">Our business network</p>
                <h2 id="supporters-title" className="h-xl">
                  Businesses that <em>build with us.</em>
                </h2>
              </div>
              <p className="lead">
                The founders and businesses connected to The Growth House. Explore the people and
                companies in our network.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <SupporterGrid items={HOME_SUPPORTERS} />
            <div className="btn-row" style={{ marginTop: "2rem" }}>
              <Link href="/our-supporters" className="link-arrow">
                Meet all our supporters <Icon name="arrow" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="companies-title" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 id="companies-title" className="h-md" style={{ marginBottom: "1.25rem" }}>
              Businesses connected to The Growth House
            </h2>
            <CompanyStrip />
          </Reveal>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <div>
            <h2 id="cta-title" className="h-xl">
              Bring your next <em>business challenge.</em>
            </h2>
            <p className="lead">
              Tell us where you are, what you need and what comes next. Every enquiry is read by a
              real person and considered in context.
            </p>
          </div>
          <div className="btn-row">
            <Link href="/other-services#enquire" className="btn btn--light">
              Talk to our team <Icon name="arrow" size={18} />
            </Link>
            <Link href="/founders-club#apply" className="btn btn--ghost-light">Join as a founder</Link>
            <Link href="/investors-club#apply" className="btn btn--ghost-light">Join as an investor</Link>
          </div>
        </div>
      </section>
    </>
  );
}
