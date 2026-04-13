import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact ChamiTours — Book a Sri Lanka Tour from Hambantota",
  description:
    "Get in touch with ChamiTours to book tours in Hambantota, Sri Lanka. WhatsApp, email, or phone. We respond within hours. German-speaking guides available on request.",
  keywords: [
    "contact ChamiTours", "book Sri Lanka tour", "Hambantota tour booking",
    "Sri Lanka travel inquiry", "German speaking guide Sri Lanka",
    "ChamiTours kontakt", "Sri Lanka Tour buchen", "Hambantota Reise anfragen",
  ],
  alternates: {
    canonical: "https://chamitours.com/contact",
    languages: { "en": "https://chamitours.com/contact", "de": "https://chamitours.com/contact", "x-default": "https://chamitours.com/contact" },
  },
  openGraph: {
    title: "Contact ChamiTours | Book Your Sri Lanka Adventure",
    description: "Book tours in Hambantota, Sri Lanka. Fast response — German-speaking guides available.",
    url: "https://chamitours.com/contact",
    images: [{ url: "/images/hero/sigiriya-fortress-hero.png", width: 1200, height: 630, alt: "Contact ChamiTours Sri Lanka" }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
