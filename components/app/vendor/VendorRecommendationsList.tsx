"use client";

import { apiFetch } from "@/lib/nakuru/api";
import { useEffect, useState } from "react";

type Note = {
  id: string;
  body: string;
  productId: string | null;
  createdAt: string;
  authorLabel: string;
};

export function VendorRecommendationsList() {
  const [notes, setNotes] = useState<Note[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    void apiFetch<Note[]>("/api/vendors/mine/recommendations")
      .then((rows) => {
        if (!cancelled) setNotes(rows);
      })
      .catch(() => {
        if (!cancelled) setNotes([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="t">Hub recommendations</div>
      {notes === null ? (
        <p className="m">Loading…</p>
      ) : notes.length === 0 ? (
        <p className="m">No recommendations from Hub yet.</p>
      ) : (
        <ul className="shop-stock-list">
          {notes.map((note) => (
            <li key={note.id} className="shop-stock-row">
              <div className="shop-stock-title">{note.authorLabel}</div>
              <div>{note.body}</div>
              <div className="m">
                {new Date(note.createdAt).toLocaleString("en-KE")}
                {note.productId ? ` · listing ${note.productId.slice(0, 8)}` : ""}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
