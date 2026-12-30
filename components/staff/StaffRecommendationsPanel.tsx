"use client";

import { ApiError } from "@/lib/nakuru/api";
import { staffFetch } from "@/lib/nakuru/staff-api";
import { useCallback, useEffect, useState, type FormEvent } from "react";

type Note = {
  id: string;
  body: string;
  productId: string | null;
  createdAt: string;
  authorLabel: string;
};

export function StaffRecommendationsPanel({ vendorId }: { vendorId: string }) {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const rows = await staffFetch<Note[]>(
        `/api/admin/vendors/${vendorId}/recommendations`,
      );
      setNotes(rows);
      setError(null);
    } catch (err) {
      setNotes([]);
      setError(
        err instanceof ApiError ? err.message : "Could not load recommendations.",
      );
    }
  }, [vendorId]);

  useEffect(() => {
    void load();
  }, [load]);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const text = body.trim();
    if (!text || busy) return;
    setBusy(true);
    try {
      await staffFetch(`/api/admin/vendors/${vendorId}/recommendations`, {
        method: "POST",
        body: JSON.stringify({ body: text }),
      });
      setBody("");
      await load();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not save recommendation.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card">
      <div className="t">Recommendations</div>
      <p className="m">
        Notes the seller sees in Selling. WhatsApp is on the shop profile.
      </p>
      {error ? <div className="err">{error}</div> : null}
      <form onSubmit={(ev) => void submit(ev)}>
        <label htmlFor="hub-reco">Note for this shop</label>
        <textarea
          id="hub-reco"
          rows={4}
          maxLength={4000}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          disabled={busy}
        />
        <button type="submit" className="btn s" disabled={busy || !body.trim()}>
          {busy ? "Saving…" : "Send to seller"}
        </button>
      </form>
      {notes === null ? (
        <p className="m">Loading…</p>
      ) : notes.length === 0 ? (
        <p className="m">No recommendations yet.</p>
      ) : (
        <ul className="shop-stock-list">
          {notes.map((note) => (
            <li key={note.id} className="shop-stock-row">
              <div className="shop-stock-title">{note.authorLabel}</div>
              <div>{note.body}</div>
              <div className="m">
                {new Date(note.createdAt).toLocaleString("en-KE")}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
