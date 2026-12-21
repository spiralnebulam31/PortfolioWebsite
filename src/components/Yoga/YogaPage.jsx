import YogaNavbar from "./YogaNavbar.jsx";
import YogaFooter from "./YogaFooter.jsx";
import { yogaNavLinks } from "./constants.js";
import "./Yoga.scss";

// The yoga subsite (/my-yoga-journey). It has its own navbar, footer and
// popups on the yoga palette, and shares nothing visible with the web dev
// site. Sections only have titles for now; content and photos come later.
const YogaPage = () => {
  return (
    <div className="yoga">
      <a href="#yoga-main" className="yoga__skip-link">
        Skip to main content
      </a>

      <YogaNavbar />

      <main id="yoga-main" tabIndex={-1} className="yoga__main">
        <header className="yoga__hero">
          <p className="yoga__eyebrow">Anastasia Adamoudi, Yoga Teacher</p>
          <h1 className="yoga__title">My Yoga Journey</h1>
          <span className="yoga__rule" aria-hidden="true" />
        </header>

        {yogaNavLinks.map((link, index) => (
          <section
            key={link.id}
            id={link.id}
            aria-labelledby={`${link.id}-title`}
            className={`yoga__section ${index % 2 === 0 ? "yoga__section--tinted" : ""}`}
          >
            <div className="yoga__section-inner">
              <h2 id={`${link.id}-title`} className="yoga__section-title">
                {link.heading}
              </h2>
              <span className="yoga__rule" aria-hidden="true" />
            </div>
          </section>
        ))}
      </main>

      <YogaFooter />
    </div>
  );
};

export default YogaPage;
