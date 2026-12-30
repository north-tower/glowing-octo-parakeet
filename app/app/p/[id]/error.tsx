"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ListingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="hh-wrap pd-state">
      <div className="pd-inner">
        <div className="card pd-card">
          <h1 className="pd-about-title">Couldn’t load this listing</h1>
          <p className="m">Check your connection and try again.</p>
          <button
            type="button"
            className="hh-btn hh-btn-dark full"
            style={{ marginTop: 12 }}
            onClick={reset}
          >
            Try again
          </button>
          <Link
            href="/app"
            className="hh-btn hh-btn-ghost full"
            style={{ marginTop: 8 }}
          >
            Browse marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
