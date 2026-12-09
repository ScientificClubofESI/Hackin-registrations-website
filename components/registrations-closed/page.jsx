import Link from "next/link";

export default function RegistrationsClosed() {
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
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </span>
            <h1>
              Registrations <span className="accent">Closed</span>
            </h1>
          </div>

          <p className="success-text">
            Thank you for your interest in HackIN.
            <br className="success-br" /> Registrations for this edition are now
            closed.
          </p>

          <Link href="/" className="action-button success-button">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
