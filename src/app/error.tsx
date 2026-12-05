'use client';
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="error-page container">
      <h1>
        Something interrupted
        <br />
        the experience.
      </h1>
      <p>Please try loading this page again.</p>
      <button className="button" onClick={reset}>
        Try Again
      </button>
    </section>
  );
}
