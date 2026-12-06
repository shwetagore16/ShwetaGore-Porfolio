import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { Shell } from "@/components/shell";
import { pages, projects } from "@/lib/content";
import { siteOrigin } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 900",
});
const space = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "300 700",
});
const description =
  "Shweta Gore’s engineering portfolio. Explore software, cybersecurity and blockchain projects, architecture walkthroughs and technical notes from VIT Pune.";
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: "Shweta Gore | Engineering Portfolio",
    template: "%s | Shweta Gore",
  },
  description,
  authors: [{ name: "Shweta Gore" }],
  openGraph: {
    type: "website",
    title: "Shweta Gore | Engineering Portfolio",
    description,
    images: [
      { url: "/shweta-gore.jpg", width: 768, height: 768, alt: "Shweta Gore" },
    ],
  },
  twitter: {
    card: "summary",
    title: "Shweta Gore | Engineering Portfolio",
    description,
    images: ["/shweta-gore.jpg"],
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#101623" },
  ],
};
const initTheme =
  "try{var t=localStorage.getItem('sg-theme');document.documentElement.dataset.theme=(t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))?'dark':'light'}catch{}";
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") || undefined;
  return (
    <html
      lang="en"
      className={inter.variable + " " + space.variable}
      suppressHydrationWarning
    >
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <Shell
          results={[
            ...pages.map((p) => ({
              title: p.title,
              href: p.href,
              kind: p.group,
            })),
            ...projects.map((p) => ({
              title: p.title,
              href: "/projects/" + p.slug,
              kind: p.category,
            })),
          ]}
        >
          {children}
        </Shell>
      </body>
    </html>
  );
}
