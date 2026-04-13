import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel Blog — Sri Lanka Tips, Guides & Stories from Hambantota",
  description:
    "Read ChamiTours' travel blog: wildlife safari tips, whale watching guides, beach recommendations, cultural insights, and local food stories from Hambantota and Southern Sri Lanka.",
  keywords: [
    "Sri Lanka travel blog", "Hambantota travel tips", "Yala safari guide",
    "Mirissa whale watching tips", "southern Sri Lanka blog", "Sri Lanka travel stories",
    "Sri Lanka Reiseblog", "Hambantota Tipps", "Yala Safari Ratgeber",
  ],
  alternates: {
    canonical: "https://chamitours.com/blogs",
    languages: { "en": "https://chamitours.com/blogs", "de": "https://chamitours.com/blogs", "x-default": "https://chamitours.com/blogs" },
  },
  openGraph: {
    title: "Travel Blog | ChamiTours — Sri Lanka Stories",
    description: "Tips, guides and stories from Hambantota and Southern Sri Lanka.",
    url: "https://chamitours.com/blogs",
    images: [{ url: "/images/destinations/ella-nine-arch.png", width: 1200, height: 630, alt: "Nine Arch Bridge Ella — Sri Lanka travel blog" }],
  },
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
