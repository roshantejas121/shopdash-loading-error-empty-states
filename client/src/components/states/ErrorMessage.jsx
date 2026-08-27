/**
 * Mercantile Ledger design reminder: failures are recoverable operational moments;
 * pair precise language, a visible recovery action, and a clear cobalt signal.
 */
import { RotateCcw, WifiOff } from "lucide-react";

export function ErrorMessage({ message, onRetry }) {
  return (
    <section className="state-panel error-panel" role="alert" aria-live="assertive">
      <div className="state-rule state-rule-error" />
      <div className="state-icon error-icon"><WifiOff size={28} strokeWidth={1.8} /></div>
      <div className="state-message">
        <span className="state-sunburst" aria-hidden="true">✦</span>
        <p className="eyebrow text-rust">CONNECTION INTERRUPTED</p>
        <h2>That part of the ledger is unreachable.</h2>
        <p className="state-copy">{message}</p>
        {onRetry && (
          <button className="primary-button" onClick={onRetry} type="button">
            <RotateCcw size={16} />
            Try again
          </button>
        )}
      </div>
      <img className="state-art error-art" src="/manus-storage/shopdash-recovery-compass_98f2a29d.jpg" alt="A cobalt compass resting on paper" />
    </section>
  );
}

export default ErrorMessage;
