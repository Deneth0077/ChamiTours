import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sri Lanka Tours — Yala Safari, Whale Watching & More",
  description:
    "Browse all ChamiTours tours from Hambantota: Yala National Park 4WD safari, Mirissa whale watching, Bundala birdwatching, Kataragama temple tours, Rekawa turtle watching and beach day trips.",
  keywords: [
    "Hambantota tours", "Yala safari tour", "Mirissa whale watching",
    "Bundala birdwatching", "Kataragama temple tour", "Sri Lanka wildlife tour",
    "Hambantota Touren", "Yala Safari buchen", "Walbeobachtung Mirissa",
  ],
  alternates: {
    canonical: "https://chamitours.com/tours",
    languages: { "en": "https://chamitours.com/tours", "de": "https://chamitours.com/tours", "x-default": "https://chamitours.com/tours" },
  },
  openGraph: {
    title: "Sri Lanka Tours | ChamiTours",
    description: "Wildlife safaris, whale watching, cultural tours from Hambantota, Sri Lanka.",
    url: "https://chamitours.com/tours",
    images: [{ url: "/images/destinations/yala-leopard.png", width: 1200, height: 630, alt: "Yala safari — leopard in Sri Lanka" }],
  },
};

export default function ToursLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
