import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Popular Destinations in Southern Sri Lanka — Hambantota, Yala, Mirissa",
  description:
    "Discover the best destinations in Southern Sri Lanka near Hambantota: Yala National Park, Mirissa beach, Galle Fort, Ella Hill Country, Bundala Wetland, and Kataragama temple.",
  keywords: [
    "southern Sri Lanka destinations", "Hambantota attractions", "Yala National Park",
    "Mirissa beach", "Galle Fort", "Ella Sri Lanka", "Bundala wetland",
    "Hambantota Sehenswürdigkeiten", "Yala Nationalpark", "Südsri Lanka Reiseziele",
  ],
  alternates: {
    canonical: "https://chamitours.com/destinations",
    languages: { "en": "https://chamitours.com/destinations", "de": "https://chamitours.com/destinations", "x-default": "https://chamitours.com/destinations" },
  },
  openGraph: {
    title: "Destinations in Southern Sri Lanka | ChamiTours",
    description: "Explore Yala, Mirissa, Galle, Ella and more — all accessible from Hambantota.",
    url: "https://chamitours.com/destinations",
    images: [{ url: "/images/destinations/sigiriya-rock-fortress.png", width: 1200, height: 630, alt: "Sigiriya Rock Fortress — Sri Lanka destination" }],
  },
};

export default function DestinationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
