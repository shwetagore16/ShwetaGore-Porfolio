import Link from "next/link";
export default function NotFound() {
  return (
    <section className="page-pad narrow">
      <div className="eyebrow">404 / Page unavailable</div>
      <h1>
        Page not found<span className="blue">.</span>
      </h1>
      <p className="lede">
        This address doesn’t match a page in the portfolio.
      </p>
      <Link href="/" className="btn primary">
        Back to overview
      </Link>
    </section>
  );
}
