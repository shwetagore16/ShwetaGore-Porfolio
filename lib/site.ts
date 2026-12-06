import "server-only";

export function siteOrigin() {
  const value =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000");
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol))
    throw new Error("SITE_URL must be an HTTP or HTTPS origin.");
  return url.origin;
}

export function contactEmail() {
  const email = process.env.PORTFOLIO_EMAIL?.trim() || "";
  return /^[^\s@?,&#]+@[^\s@?,&#]+\.[^\s@?,&#]+$/.test(email) ? email : "";
}
