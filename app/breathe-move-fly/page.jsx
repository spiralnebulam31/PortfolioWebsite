import YogaPage from "../../src/components/Yoga/YogaPage.jsx";

const title = "Breathe, Move & Fly | Anastasia Adamoudi, Yoga Teacher";
const description =
  "A little space dedicated to my yoga practice, training and teaching journey: Hatha, Vinyasa, Ashtanga and Aerial Yoga.";

// The root layout's metadata describes the web dev site, so everything that
// would otherwise carry over from it is overridden here. openGraph and
// twitter are replaced as whole objects, not merged, so they're given in full.
export const metadata = {
  title,
  description,
  keywords: ["Anastasia Adamoudi", "yoga teacher", "yoga", "yoga journey"],
  alternates: {
    canonical: "/breathe-move-fly",
  },
  openGraph: {
    type: "website",
    url: "/breathe-move-fly",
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
