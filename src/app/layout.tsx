import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Preloader from "@/components/common/Preloader";
import FloatingActions from "@/components/common/FloatingActions";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { LanguageProvider } from "@/components/common/LanguageProvider";
import { LocalBusinessSchema } from "@/components/common/SchemaMarkup";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

const SITE_URL = "https://chamitours.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ChamiTours — Sri Lanka's Premier Tour Guide | Hambantota",
    template: "%s | ChamiTours Sri Lanka",
  },
  description:
    "Discover Sri Lanka with ChamiTours. Book wildlife safaris in Yala, whale watching in Mirissa, Bundala birdwatching, cultural tours and beach holidays in Hambantota & Southern Sri Lanka.",
  keywords: [
    "Sri Lanka tours", "ChamiTours", "Hambantota tours", "Yala safari",
    "Mirissa whale watching", "Bundala birdwatching", "Kataragama temple",
    "Southern Sri Lanka travel", "Sri Lanka tour packages", "Hambantota Reisen",
    "Safari Hambantota", "Walbeobachtung Sri Lanka", "Yala Nationalpark Safari",
  ],
  authors: [{ name: "ChamiTours", url: SITE_URL }],
  creator: "ChamiTours",
  publisher: "ChamiTours",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en": SITE_URL,
      "de": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "de_DE",
    url: SITE_URL,
    siteName: "ChamiTours",
    title: "ChamiTours — Sri Lanka's Premier Tour Guide",
    description: "Premium guided tours in Hambantota & Southern Sri Lanka. Yala safaris, whale watching, cultural experiences & more.",
    images: [
      {
        url: "/images/hero/sigiriya-fortress-hero.png",
        width: 1200,
        height: 630,
        alt: "ChamiTours — Sigiriya Rock Fortress, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChamiTours — Sri Lanka's Premier Tour Guide",
    description: "Premium guided tours in Hambantota & Southern Sri Lanka.",
    images: ["/images/hero/sigiriya-fortress-hero.png"],
    creator: "@chamitours",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_ID", // Replace with actual ID from Search Console
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} antialiased font-sans`} suppressHydrationWarning>
        {/* Global JSON-LD Schema — injected on every page */}
        <LocalBusinessSchema />
        <ThemeProvider>
          <LanguageProvider>
            <Preloader />
            <Navbar />
            <main>{children}</main>
            <FloatingActions />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
