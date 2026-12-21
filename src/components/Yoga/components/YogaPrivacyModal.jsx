"use client";

import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import CloseIcon from "../../shared/CloseIcon.jsx";
import "../styling/YogaModal.scss";

const YogaPrivacyModal = ({ isOpen, onClose }) => {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      center
      closeIcon={<CloseIcon label="Close privacy policy" />}
      classNames={{
        overlay: "yoga-modal__overlay",
        modal: "yoga-modal__panel",
      }}
      // Deliberately neutral ID: ad blockers' cookie-banner filters hide
      // elements with IDs like "privacy-policy-modal".
      ariaLabelledby="yoga-dialog-heading-data"
    >
      <h2 id="yoga-dialog-heading-data" className="yoga-modal__title">
        Privacy Policy
      </h2>
      <p className="yoga-modal__text yoga-modal__text--centred">
        If you contact me by email or through the contact form, I will only
        use your email address to reply to your message. I will not share your name or email address with any
        third parties.
      </p>
    </Modal>
  );
};

export default YogaPrivacyModal;
