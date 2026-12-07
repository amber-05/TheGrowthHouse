/**
 * Photography slots. Each has a default photo in /public/images/photos; an admin can
 * swap any of them on the live site or at /admin/photos (no redeploy needed).
 *
 * The defaults are stock photographs from Unsplash (Unsplash License: free for
 * commercial use). They are illustrative, not pictures of The Growth House or its
 * members, so never caption them as real events or people. The comment on each line
 * is the Unsplash image id. Photos are shown in black and white by the stylesheet.
 */
export type PhotoSlot =
  | "heroMain"
  | "heroSmall"
  | "community1"
  | "community2"
  | "community3"
  | "foundersHero"
  | "investorsHero"
  | "servicesHero"
  | "supportersHero"
  | "serviceDiagnostic"
  | "serviceDiligence"
  | "serviceDeck"
  | "servicePartner"
  | "serviceFinance"
  | "serviceLegal"
  | "boardroom"
  | "pitching"
  | "investorMeeting"
  | "startupOffice"
  | "leadership"
  | "networking";

type PhotoConfig = {
  src: string;
  alt: string;
  /** CSS object-position for cropped photos. */
  position?: string;
};

const dir = "/images/photos";

export const PHOTOS: Record<PhotoSlot, PhotoConfig> = {
  heroMain: { src: `${dir}/hero-main.jpg`, alt: "A leadership team meeting in a glass-walled boardroom" }, // 1542744095-fcf48d80b0fd
  heroSmall: { src: `${dir}/hero-small.jpg`, alt: "Colleagues in discussion across a table with a laptop" }, // 1517245386807-bb43f82c33c4
  community1: { src: `${dir}/community-1.jpg`, alt: "A speaker addressing a seated team in an office" }, // 1556761175-5973dc0f32e7
  community2: { src: `${dir}/community-2.jpg`, alt: "Two colleagues reviewing work on a screen" }, // 1531482615713-2afd69097998
  community3: { src: `${dir}/community-3.jpg`, alt: "A working session over documents and laptops" }, // 1454165804606-c3d57bc86b40
  foundersHero: { src: `${dir}/founders-hero.jpg`, alt: "Three people reviewing a plan on a laptop" }, // 1573167243872-43c6433b9d40
  investorsHero: { src: `${dir}/investors-hero.jpg`, alt: "A handshake across a meeting table" }, // 1521791136064-7986c2920216
  servicesHero: { src: `${dir}/services-hero.jpg`, alt: "Advisers going through paperwork together" }, // 1565688534245-05d6b5be184a
  supportersHero: { src: `${dir}/supporters-hero.jpg`, alt: "An audience at a business conference" }, // 1540575467063-178a50c2df87
  serviceDiagnostic: { src: `${dir}/service-diagnostic.jpg`, alt: "Business reports and charts spread across a desk" }, // 1434626881859-194d67b2b86f
  serviceDiligence: { src: `${dir}/service-diligence.jpg`, alt: "Documents being checked line by line" }, // 1562564055-71e051d33c19
  serviceDeck: { src: `${dir}/service-deck.jpg`, alt: "A team arranging a presentation storyline on a wall" }, // 1552664730-d307ca884978
  servicePartner: { src: `${dir}/service-partner.jpg`, alt: "A one-to-one advisory session" }, // 1551836022-d5d88e9218df
  serviceFinance: { src: `${dir}/service-finance.jpg`, alt: "Financial charts being reviewed on a laptop" }, // 1542744173-05336fcc7ad4
  serviceLegal: { src: `${dir}/service-legal.jpg`, alt: "A document being signed" }, // 1450101499163-c8848c66ca85
  // "In the room" and "How we work" photo bands.
  boardroom: { src: `${dir}/boardroom.jpg`, alt: "A boardroom discussion around a long table" }, // 1573164574572-cb89e39749b4
  pitching: { src: `${dir}/pitching.jpg`, alt: "A presentation to a group in a meeting room" }, // 1542744173-8e7e53415bb0
  investorMeeting: { src: `${dir}/investor-meeting.jpg`, alt: "A meeting in conversation around a conference table" }, // 1573496130407-57329f01f769
  startupOffice: { src: `${dir}/startup-office.jpg`, alt: "A team at work in an open office" }, // 1556761175-b413da4baf72
  leadership: { src: `${dir}/leadership.jpg`, alt: "A management team meeting" }, // 1568992687947-868a62a9f521
  networking: { src: `${dir}/networking.jpg`, alt: "Professionals talking at a networking gathering" }, // 1515187029135-18ee286d815b
};
