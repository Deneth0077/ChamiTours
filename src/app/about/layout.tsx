import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ChamiTours — Sri Lanka's Trusted Local Tour Operator",
  description:
    "Learn about ChamiTours — founded in Hambantota, Sri Lanka. Over 12 years of experience, 50+ local expert guides, 2,800+ happy travelers, and a 4.9★ average rating. SLTDA licensed.",
  keywords: [
    "about ChamiTours", "Sri Lanka tour operator", "Hambantota travel company",
    "SLTDA licensed guide", "local Sri Lanka guide", "trusted tour company Sri Lanka",
    "ChamiTours über uns", "Sri Lanka Reiseveranstalter",
  ],
  alternates: {
    canonical: "https://chamitours.com/about",
    languages: { "en": "https://chamitours.com/about", "de": "https://chamitours.com/about", "x-default": "https://chamitours.com/about" },
  },
  openGraph: {
    title: "About ChamiTours | Sri Lanka's Local Tour Experts",
    description: "12+ years, 50+ guides, 2,800+ travelers — trusted Sri Lanka tour operator from Hambantota.",
    url: "https://chamitours.com/about",
    images: [{ url: "/images/tours/stilt-fishermen.png", width: 1200, height: 630, alt: "ChamiTours guide with stilt fishermen in Sri Lanka" }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
