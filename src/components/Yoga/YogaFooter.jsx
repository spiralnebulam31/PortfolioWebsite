"use client";

import { useState } from "react";
import YogaPrivacyModal from "./YogaPrivacyModal.jsx";
import YogaAccessibilityModal from "./YogaAccessibilityModal.jsx";
import "./YogaFooter.scss";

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
