/**
 * Mercantile Ledger design reminder: empty space should introduce the next merchant action,
 * using warm editorial imagery and supportive, non-technical copy.
 */
import { ArrowUpRight, PackageOpen } from "lucide-react";

export function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <section className="state-panel empty-panel" aria-live="polite">
      <div className="state-rule state-rule-maize" />
      <div className="state-icon empty-icon"><PackageOpen size={29} strokeWidth={1.8} /></div>
      <div className="state-message">
        <span className="state-sunburst" aria-hidden="true">✦</span>
        <p className="eyebrow text-maize">THE NEXT ENTRY STARTS HERE</p>
        <h2>{title}</h2>
        <p className="state-copy">{message}</p>
        {actionLabel && onAction && (
          <button className="primary-button" onClick={onAction} type="button">
            {actionLabel}
            <ArrowUpRight size={16} />
          </button>
        )}
      </div>
      <img className="state-art empty-art" src="/manus-storage/shopdash-empty-package_f413b73b.jpg" alt="An empty cobalt shopping bag on paper" />
    </section>
  );
}

export default EmptyState;
