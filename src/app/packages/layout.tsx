import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages — Curated Holiday Deals",
  description:
    "Explore ChamiTours' curated Sri Lanka tour packages from Hambantota. Multi-day wildlife safari packages, whale watching & beach combos, cultural heritage tours, and family holiday deals.",
  keywords: [
    "Sri Lanka tour packages", "Hambantota holiday package", "Yala safari package",
    "Sri Lanka family tour", "southern Sri Lanka package deal",
    "Sri Lanka Reisepakete", "Hambantota Pauschalreise",
  ],
  alternates: {
    canonical: "https://chamitours.com/packages",
    languages: { "en": "https://chamitours.com/packages", "de": "https://chamitours.com/packages", "x-default": "https://chamitours.com/packages" },
  },
  openGraph: {
    title: "Sri Lanka Tour Packages | ChamiTours",
    description: "Curated holiday packages from Hambantota — wildlife, beaches, and culture.",
    url: "https://chamitours.com/packages",
    images: [{ url: "/images/hero/sigiriya-fortress-hero.png", width: 1200, height: 630, alt: "Sri Lanka tour package — Sigiriya" }],
  },
};

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
