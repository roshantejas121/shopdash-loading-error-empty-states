/**
 * Mercantile Ledger design reminder: preserve the eventual content footprint,
 * use quiet parchment tones, and make in-flight work visible without distraction.
 */
export function SkeletonCard({ count = 4, variant = "ledger" }) {
  return (
    <div className={`skeleton-stack skeleton-${variant}`} aria-label="Loading content" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <div className="skeleton-card" key={index}>
          {variant === "customers" && <div className="skeleton-avatar shimmer" />}
          <div className="skeleton-copy">
            <div className="skeleton-line shimmer w-44" />
            <div className="skeleton-line shimmer w-28 short" />
          </div>
          <div className="skeleton-amount shimmer" />
        </div>
      ))}
      <span className="sr-only">Loading {count} records</span>
    </div>
  );
}

export default SkeletonCard;
