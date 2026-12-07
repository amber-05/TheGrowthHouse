import { setSlot } from "../actions";
import { PHOTOS, type PhotoSlot } from "@/config/photos";
import { requireAdmin } from "@/lib/admin-auth";
import { adminListMedia, adminSlotOverrides } from "@/lib/content";

const LABELS: Record<PhotoSlot, string> = {
  heroMain: "Home: main hero photo",
  heroSmall: "Home: small round hero photo",
  community1: "Home: community photo 1",
  community2: "Home: community photo 2",
  community3: "Home: community photo 3",
  foundersHero: "Founders Club: top photo (also on home)",
  investorsHero: "Investors Club: top photo (also on home)",
  servicesHero: "Other Services: top photo (also on home)",
  supportersHero: "Our Supporters: top photo",
  serviceDiagnostic: "Service card: Business Diagnostic",
  serviceDiligence: "Service card: Due Diligence Support",
  serviceDeck: "Service card: Pitch Deck Development",
  servicePartner: "Service card: Growth Partner",
  serviceFinance: "Service card: Financial Support",
  serviceLegal: "Service card: Legal & Compliance Support",
  boardroom: "Photo band: boardroom",
  pitching: "Photo band: pitching",
  investorMeeting: "Investor meeting (Investors Club and home band)",
  startupOffice: "Photo band: startup office",
  leadership: "Photo band: leadership",
  networking: "Photo band: networking",
};

export default async function AdminPhotos({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireAdmin();
  const { saved } = await searchParams;
  const [media, overrides] = await Promise.all([adminListMedia(), adminSlotOverrides()]).catch(
    () => [null, {} as Awaited<ReturnType<typeof adminSlotOverrides>>] as const,
  );
  const images = media?.filter((m) => m.kind === "image") ?? [];

  return (
    <>
      <h1 className="h-lg">Page photos</h1>
      <p>
        Choose which uploaded photo appears in each spot on the website. Spots left on “Default” show the built-in
        stock photo. Photos in these spots display in black and white. Upload photos first under Photos &amp; videos.
      </p>
      {saved && <p className="admin__ok" role="status">Saved. The change is live.</p>}
      {media === null && <p className="admin__error">Could not load the library. Check the Supabase setup.</p>}
      <ul className="admin__list">
        {(Object.keys(PHOTOS) as PhotoSlot[]).map((slot) => {
          const o = overrides[slot];
          return (
            <li key={slot} className="admin__card">
              <form action={setSlot} className="admin__form admin__slot">
                <input type="hidden" name="slot" value={slot} />
                <strong>{LABELS[slot]}</strong>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="admin__slotimg" src={o?.url ?? PHOTOS[slot].src} alt="" loading="lazy" />
                <label className="admin__field">
                  <span>Photo</span>
                  <select name="url" defaultValue={o?.url ?? ""}>
                    <option value="">Default</option>
                    {images.map((m) => (
                      <option key={m.id} value={m.url}>{m.title || m.path}</option>
                    ))}
                  </select>
                </label>
                <label className="admin__field">
                  <span>Alt text</span>
                  <input name="alt" defaultValue={o?.alt ?? ""} placeholder={PHOTOS[slot].alt} maxLength={300} />
                </label>
                <button className="btn btn--sm">Save</button>
              </form>
            </li>
          );
        })}
      </ul>
    </>
  );
}
