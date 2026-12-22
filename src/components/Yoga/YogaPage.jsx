import Image from "next/image";
import heroBg from "../../assets/yoga/hero-bg.webp";
import YogaNavbar from "./components/YogaNavbar.jsx";
import YogaFooter from "./components/YogaFooter.jsx";
import AboutMe from "./components/sections/AboutMe.jsx";
import TeachingApproach from "./components/sections/TeachingApproach.jsx";
import Qualifications from "./components/sections/Qualifications.jsx";
import Upcoming from "./components/sections/Upcoming.jsx";
import Contact from "./components/sections/Contact.jsx";
import { yogaStyles } from "./data/constants.js";
import "./styling/Yoga.scss";

// The sections in page order (keep in step with yogaNavLinks in
// data/constants.js, which gives the menu its order). Every other one is
// tinted, starting with the second, so the hero photo fades into a plain
// seashell section.
const sections = [AboutMe, TeachingApproach, Qualifications, Upcoming, Contact];

// The yoga subsite (/breathe-move-fly). It has its own navbar, footer and
// popups on the yoga palette, and shares nothing visible with the web dev
// site.
const YogaPage = () => {
  return (
    <div className="yoga">
      <a href="#yoga-main" className="yoga__skip-link">
        Skip to main content
      </a>

      <YogaNavbar />

      <main id="yoga-main" tabIndex={-1} className="yoga__main">
        <header className="yoga__hero">
          {/* Text first: above the photo on small screens, laid over its
              sky from lg up (see Yoga.scss). */}
          <div className="yoga__hero-content">
            <p className="yoga__eyebrow">{yogaStyles.join(" · ")}</p>
            <h1 className="yoga__title">Breathe, Move &amp; Fly</h1>
            <p className="yoga__tagline">
              Breathe with awareness. Move with intention. Fly with freedom.
            </p>
            <span className="yoga__rule" aria-hidden="true" />
          </div>
          {/* Wheel pose on the beach. Decorative, so empty alt. next/image
              serves a size and format to suit each screen; preload + eager
              because it's the first thing seen. The box takes the photo's
              own shape, so nothing is cropped. */}
          <div
            className="yoga__hero-media"
            style={{ "--hero-aspect": `${heroBg.width} / ${heroBg.height}` }}
          >
            <Image
              src={heroBg}
              alt=""
              fill
              sizes="100vw"
              preload
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              className="yoga__hero-image"
            />
          </div>
        </header>

        {sections.map((Section, index) => (
          // A fixed list, so its position is a stable key.
          <Section key={index} tinted={index % 2 === 1} />
        ))}
      </main>

      <YogaFooter />
    </div>
  );
};

export default YogaPage;
