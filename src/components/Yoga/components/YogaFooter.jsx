"use client";

import { useState } from "react";
import YogaPrivacyModal from "./YogaPrivacyModal.jsx";
import YogaAccessibilityModal from "./YogaAccessibilityModal.jsx";
import EmailIcon from "./icons/EmailIcon.jsx";
import InstagramIcon from "./icons/InstagramIcon.jsx";
import { yogaEmail, yogaInstagramUrl } from "../data/constants.js";
import "../styling/YogaFooter.scss";

const YogaFooter = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);

  return (
    <footer className="yoga-footer">
      <div className="yoga-footer__body">
        <p className="yoga-footer__copyright">
          <span className="yoga-footer__copyright-mark">©</span>
          2026 Anastasia Adamoudi
        </p>

        <ul className="yoga-footer__social-links">
          <li>
            {/* Icon-only links: aria-label gives them their accessible
                name, and title shows it as a tooltip on hover. */}
            <a
              href={`mailto:${yogaEmail}`}
              className="yoga-footer__social"
              aria-label={`Email me at ${yogaEmail}`}
              title="Email"
            >
              <EmailIcon className="yoga-footer__social-icon" />
            </a>
          </li>
          <li>
            <a
              href={yogaInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="yoga-footer__social"
              aria-label="Instagram (opens in a new tab)"
              title="Instagram"
            >
              <InstagramIcon className="yoga-footer__social-icon" />
            </a>
          </li>
        </ul>

        <div className="yoga-footer__legal">
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="yoga-footer__legal-link"
          >
            Privacy Policy
          </button>

          <span className="yoga-footer__legal-divider" aria-hidden="true">|</span>

          <button
            type="button"
            onClick={() => setAccessibilityOpen(true)}
            className="yoga-footer__legal-link"
          >
            Web Accessibility Statement
          </button>
        </div>
      </div>

      <YogaPrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <YogaAccessibilityModal isOpen={accessibilityOpen} onClose={() => setAccessibilityOpen(false)} />
    </footer>
  );
};

export default YogaFooter;
