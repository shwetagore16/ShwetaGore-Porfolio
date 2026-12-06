"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page-pad">
      <h1>Page unavailable</h1>
      <p>This view could not be loaded.</p>
      <button className="btn primary" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
