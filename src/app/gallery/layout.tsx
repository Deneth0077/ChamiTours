import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sri Lanka Photo Gallery — Hambantota, Yala, Mirissa & More",
  description:
    "Browse stunning photos from Sri Lanka's most beautiful destinations: Yala National Park leopards, Mirissa beaches, Sigiriya fortress, Ella highlands, temples, and wildlife — all from ChamiTours.",
  keywords: [
    "Sri Lanka photography", "Hambantota photos", "Yala safari photos",
    "Mirissa beach pictures", "Sri Lanka wildlife gallery", "Sigiriya photos",
    "Sri Lanka Bilder", "Yala Nationalpark Fotos", "Hambantota Galerie",
  ],
  alternates: {
    canonical: "https://chamitours.com/gallery",
    languages: { "en": "https://chamitours.com/gallery", "de": "https://chamitours.com/gallery", "x-default": "https://chamitours.com/gallery" },
  },
  openGraph: {
    title: "Sri Lanka Photo Gallery | ChamiTours",
    description: "Stunning photos from Yala, Mirissa, Sigiriya and all of Southern Sri Lanka.",
    url: "https://chamitours.com/gallery",
    images: [{ url: "/images/destinations/sigiriya-rock-fortress.png", width: 1200, height: 630, alt: "Sigiriya Rock Fortress gallery photo" }],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
