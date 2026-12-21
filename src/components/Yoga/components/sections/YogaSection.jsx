import { yogaNavLinks } from "../../data/constants.js";

// The frame every section shares: its anchor (for the menu links), its
// title and gold rule, and the optional light teal tint. The title comes
// from data/constants.js, so the menu and the section can't drift apart.
const YogaSection = ({ id, tinted = false, children }) => {
  const { heading } = yogaNavLinks.find((link) => link.id === id);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`yoga__section ${tinted ? "yoga__section--tinted" : ""}`}
    >
      <div className="yoga__section-inner">
        <h2 id={`${id}-title`} className="yoga__section-title">
          {heading}
        </h2>
        <span className="yoga__rule" aria-hidden="true" />
        {children}
      </div>
    </section>
  );
};

export default YogaSection;
