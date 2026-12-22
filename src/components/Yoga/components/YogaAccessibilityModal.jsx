"use client";

import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import CloseIcon from "../../shared/CloseIcon.jsx";
import "../styling/YogaModal.scss";

// Same structure as the web dev site's statement (EU model accessibility
// statement), rewritten for the yoga pages. The page is still being written,
// so it only claims what has actually been checked so far; update the
// compliance and assessment sections once it has been fully tested, and
// REVIEWED_DATE whenever the statement is re-checked.
const PREPARED_DATE = "21 December 2026";
const REVIEWED_DATE = "22 December 2026";

const YogaAccessibilityModal = ({ isOpen, onClose }) => {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      center
      closeIcon={<CloseIcon label="Close accessibility statement" />}
      classNames={{
        overlay: "yoga-modal__overlay",
        modal: "yoga-modal__panel",
      }}
      ariaLabelledby="yoga-dialog-heading-a11y"
    >
      <h2 id="yoga-dialog-heading-a11y" className="yoga-modal__title">
        Accessibility Statement
      </h2>

      <p className="yoga-modal__text">
        I want my yoga pages to be usable by as many people as possible,
        including people who use screen readers, keyboard navigation, screen
        magnification or other assistive technologies.
      </p>

      <h3 className="yoga-modal__heading">Compliance status</h3>
      <p className="yoga-modal__text">
        These pages are built to meet the{" "}
        <a
          href="https://www.w3.org/TR/WCAG22/"
          target="_blank"
          rel="noopener noreferrer"
          className="yoga-modal__link"
        >
          Web Content Accessibility Guidelines (WCAG) 2.2
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>{" "}
        at level AA. They are new and still being written, so they have not
        been fully tested yet.
      </p>

      <h3 className="yoga-modal__heading">What this means</h3>
      <ul className="yoga-modal__list">
        <li>Every link and button works with a keyboard, with a visible focus outline, and a “Skip to main content” link comes first.</li>
        <li>Pop-ups keep keyboard focus inside them while open and close with the Escape key. The mobile menu closes with the Escape key too.</li>
        <li>Headings, landmarks and labels help screen reader users find their way around.</li>
        <li>The “More info” buttons on upcoming classes tell screen readers whether the full description is open or closed.</li>
        <li>Links that open in a new tab say so to screen readers.</li>
        <li>Every contact form field has a visible label, and screen readers announce whether your message was sent.</li>
        <li>All text meets the WCAG AA contrast ratio of at least 4.5:1, including the text over the photo at the top of the page. The gold colour is only used for decoration, never for text.</li>
        <li>Buttons and controls are at least 24 by 24 pixels, so they’re easy to tap.</li>
        <li>Photos of me practising have text descriptions for screen readers. The photo at the top of the page is decorative, so screen readers skip it, as they do the emojis.</li>
        <li>If your device is set to reduce motion, smooth scrolling is turned off and content fades in gently without moving.</li>
        <li>The layout adapts to small screens and to zoomed text.</li>
      </ul>

      <h3 className="yoga-modal__heading">Content from other sources</h3>
      <p className="yoga-modal__text">
        Some links lead to other websites, such as the class booking page,
        The Yoga Factory, Instagram and Life Goats. These are outside my
        control and may not meet the same standard.
      </p>

      <h3 className="yoga-modal__heading">How this was assessed</h3>
      <p className="yoga-modal__text">
        On {REVIEWED_DATE}, I measured the contrast of every text colour
        against its background, including the text over the photo at the top
        of the page. Full testing with automated tools, a keyboard and a
        screen reader will follow once the content is complete, and I will
        update this statement then.
      </p>

      <h3 className="yoga-modal__heading">Feedback and contact</h3>
      <p className="yoga-modal__text">
        If something on these pages doesn’t work for you, or you need any
        content in a different format, please email me at{" "}
        <a
          href="mailto:anastasiaadamoudi@gmail.com?subject=Accessibility%20feedback"
          className="yoga-modal__link"
        >
          anastasiaadamoudi@gmail.com
        </a>
        . I aim to reply within 5 working days.
      </p>

      <p className="yoga-modal__meta">
        Prepared on {PREPARED_DATE}. Last reviewed on {REVIEWED_DATE}.
      </p>
    </Modal>
  );
};

export default YogaAccessibilityModal;
