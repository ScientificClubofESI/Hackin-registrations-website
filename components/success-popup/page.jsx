import Link from "next/link";

export default function SuccessPopup() {
  return (
    <main className="success-page">
      <div className="background-effects" aria-hidden="true">
        <div className="success-blur-left" />
        <div className="success-blur-right" />
      </div>

      <img src="/hackin.png" alt="Hackin" className="success-logo" />

      <section className="success-card">
        <div className="success-inner">
          <div className="success-title">
            <span className="success-check" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h1>
              Registration <span className="accent">Complete!</span>
            </h1>
          </div>

          <p className="success-text">
            You&apos;re officially in. Your registration has been confirmed,
            <br className="success-br" /> and your journey into innovation
            starts now.
          </p>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: "100%" }} />
          </div>

          <Link href="/" className="action-button success-button">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}