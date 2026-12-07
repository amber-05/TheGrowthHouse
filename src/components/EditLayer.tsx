"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { listImages, prepareUpload, registerMedia, setSlotInline } from "@/app/admin/actions";

type Img = { url: string; label: string };

/**
 * On-page editing for signed-in admins. Visitors never run any of this: it only
 * activates when the browser holds the tgh_edit marker cookie set at admin login,
 * and every change is re-checked on the server.
 */
export default function EditLayer() {
  const pathname = usePathname();
  const router = useRouter();
  const [enabled, setEnabled] = useState(false);
  const [on, setOn] = useState(true);
  const [targets, setTargets] = useState<HTMLElement[]>([]);
  const [editing, setEditing] = useState<string | null>(null);

  useEffect(() => setEnabled(document.cookie.split("; ").some((c) => c === "tgh_edit=1")), []);

  useEffect(() => {
    if (!enabled) return;
    const scan = () => setTargets([...document.querySelectorAll<HTMLElement>("[data-slot]")]);
    scan();
    const t = setTimeout(scan, 400);
    return () => clearTimeout(t);
  }, [enabled, pathname]);

  if (!enabled) return null;
  return (
    <>
      <div className="editbar" role="region" aria-label="Site editing">
        <span>Editing</span>
        <button type="button" onClick={() => setOn((v) => !v)}>
          {on ? "Hide edit buttons" : "Show edit buttons"}
        </button>
        <a href="/admin">Admin</a>
      </div>
      {on &&
        targets.map((el, i) =>
          createPortal(
            <button type="button" className="editbtn" onClick={() => setEditing(el.dataset.slot!)}>
              Replace photo
            </button>,
            el,
            `${el.dataset.slot}-${i}`,
          ),
        )}
      {editing && (
        <Picker
          slot={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            router.refresh();
          }}
        />
      )}
    </>
  );
}

function Picker({ slot, onClose, onSaved }: { slot: string; onClose: () => void; onSaved: () => void }) {
  const [images, setImages] = useState<Img[] | null>(null);
  const [chosen, setChosen] = useState("");
  const [alt, setAlt] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, start] = useTransition();
  const file = useRef<HTMLInputElement>(null);

  const load = useCallback(
    () => listImages().then(setImages).catch(() => setMsg("Could not load photos. Are you still signed in?")),
    [],
  );
  useEffect(() => {
    load();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [load, onClose]);

  async function upload(f: File) {
    setMsg("Uploading…");
    try {
      const prep = await prepareUpload({ name: f.name, type: f.type, size: f.size });
      if ("error" in prep && prep.error) throw new Error(prep.error);
      const { uploadUrl, path, kind } = prep as { uploadUrl: string; path: string; kind: "image" | "video" };
      if (kind !== "image") throw new Error("Choose a photo, not a video.");
      const body = new FormData();
      body.append("cacheControl", "31536000");
      body.append("", f);
      if (!(await fetch(uploadUrl, { method: "PUT", body })).ok) throw new Error("Upload was rejected.");
      const reg = await registerMedia({ path, kind, title: f.name.replace(/\.[^.]+$/, "") });
      if (reg.error || !reg.url) throw new Error(reg.error ?? "Could not save the photo.");
      setChosen(reg.url);
      setMsg("");
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Upload failed.");
    }
  }

  const save = (url: string) =>
    start(async () => {
      const r = await setSlotInline(slot, url, alt);
      if (r.error) setMsg(r.error);
      else onSaved();
    });

  return (
    <div
      className="editmodal"
      role="dialog"
      aria-modal="true"
      aria-label="Replace photo"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="editmodal__box">
        <div className="editmodal__head">
          <strong>Replace photo</strong>
          <button type="button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <input
          ref={file}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          hidden
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
        />
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => file.current?.click()}>
          Upload a new photo
        </button>
        <div className="editmodal__grid" role="listbox" aria-label="Photo library">
          {images === null && <p>Loading…</p>}
          {images?.length === 0 && <p>No photos yet. Upload one.</p>}
          {images?.map((i) => (
            <button
              key={i.url}
              type="button"
              role="option"
              aria-selected={chosen === i.url}
              className={chosen === i.url ? "is-chosen" : ""}
              onClick={() => setChosen(i.url)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.url} alt={i.label} loading="lazy" />
            </button>
          ))}
        </div>
        <label className="admin__field">
          <span>Alt text (what the photo shows)</span>
          <input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={300} />
        </label>
        {msg && <p className="admin__error" role="alert">{msg}</p>}
        <div className="btn-row">
          <button type="button" className="btn btn--sm" disabled={!chosen || busy} onClick={() => save(chosen)}>
            {busy ? "Saving…" : "Use this photo"}
          </button>
          <button type="button" className="admin__link" disabled={busy} onClick={() => save("")}>
            Reset to default
          </button>
        </div>
      </div>
    </div>
  );
}
