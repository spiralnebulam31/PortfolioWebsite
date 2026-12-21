import YogaNavbar from "./YogaNavbar.jsx";
import YogaFooter from "./YogaFooter.jsx";
import YogaContactForm from "./YogaContactForm.jsx";
import {
  yogaNavLinks,
  yogaStyles,
  yogaQualifications,
  yogaEmail,
} from "./constants.js";
import "./Yoga.scss";

// Extra content for the sections that have some so far; the others only
// show their title for now.
const sectionContent = {
  qualifications: (
    <ul className="yoga__chips" aria-label="Qualifications">
      {yogaQualifications.map((qualification) => (
        <li key={qualification} className="yoga__chip">
          {qualification}
        </li>
      ))}
    </ul>
  ),
  contact: (
    <>
      <p className="yoga__contact-intro">
        Email me at{" "}
        <a href={`mailto:${yogaEmail}`} className="yoga__text-link">
          {yogaEmail}
        </a>{" "}
        or send me a message via the contact form below:
      </p>
      <YogaContactForm />
    </>
  ),
};

// The yoga subsite (/my-yoga-journey). It has its own navbar, footer and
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
          <p className="yoga__eyebrow">{yogaStyles.join(" · ")}</p>
          <h1 className="yoga__title">Breathe, Move &amp; Fly</h1>
          <p className="yoga__tagline">
            A journey through yoga, movement and self-discovery.
          </p>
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
              {sectionContent[link.id]}
            </div>
          </section>
        ))}
      </main>

      <YogaFooter />
    </div>
  );
};

export default YogaPage;
