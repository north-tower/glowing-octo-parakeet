export function ListingCardSkeleton() {
  return (
    <div className="lc lc-skel-card" aria-hidden>
      <div className="lc-media">
        <span className="lc-skel" />
      </div>
      <div className="lc-body">
        <span className="lc-skel-row lc-skel-row--price">
          <span className="lc-skel-line" />
        </span>
        <span>
          <span className="lc-skel-row lc-skel-row--title">
            <span className="lc-skel-line" />
          </span>
          <span className="lc-skel-row lc-skel-row--title">
            <span className="lc-skel-line lc-skel-line--short" />
          </span>
        </span>
        <span className="lc-skel-row">
          <span className="lc-skel-line lc-skel-line--meta" />
        </span>
        <span className="lc-skel-row">
          <span className="lc-skel-line lc-skel-line--short" />
        </span>
      </div>
    </div>
  );
}
