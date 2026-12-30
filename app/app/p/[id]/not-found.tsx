import Link from "next/link";

export default function ListingNotFound() {
  return (
    <div className="hh-wrap pd-state">
      <div className="pd-inner">
        <div className="card pd-card">
          <h1 className="pd-about-title">This listing was removed</h1>
          <p className="m">
            It may have sold out or the seller unpublished it.
          </p>
          <Link
            href="/app"
            className="hh-btn hh-btn-dark full"
            style={{ marginTop: 12 }}
          >
            Browse marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
