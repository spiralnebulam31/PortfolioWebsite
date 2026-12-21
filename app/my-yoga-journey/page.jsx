import YogaPage from "../../src/components/Yoga/YogaPage.jsx";

const title = "My Yoga Journey | Anastasia Adamoudi, Yoga Teacher";
const description =
  "Anastasia Adamoudi, yoga teacher: my yoga journey, my qualifications and how to get in touch.";

// The root layout's metadata describes the web dev site, so everything that
// would otherwise carry over from it is overridden here. openGraph and
// twitter are replaced as whole objects, not merged, so they're given in full.
export const metadata = {
  title,
  description,
  keywords: ["Anastasia Adamoudi", "yoga teacher", "yoga", "yoga journey"],
  alternates: {
    canonical: "/my-yoga-journey",
  },
  openGraph: {
    type: "website",
    url: "/my-yoga-journey",
    siteName: "Anastasia Adamoudi",
    title,
    description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport = {
  themeColor: "#fcf0ed",
};

export default function Page() {
  return <YogaPage />;
}
