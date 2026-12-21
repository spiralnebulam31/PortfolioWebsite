"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styling/YogaContactForm.scss";

// Same EmailJS service, template and key as the web dev site's form
// (components/Contact/Contact.jsx), and the same field names, so messages
// arrive through the same template.
const serviceCode = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_CODE;
const templateCode = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CODE;
const userID = process.env.NEXT_PUBLIC_EMAILJS_USER_ID;

const statusMessages = {
  sending: "Sending your message…",
  sent: "Thank you, your message has been sent. I’ll reply as soon as I can.",
  error: "Sorry, your message couldn’t be sent. Please try again, or email me instead.",
};

const YogaContactForm = () => {
  const form = useRef(null);
  // idle | sending | sent | error. Shown in a live region below the button,
  // so screen readers announce the result too (instead of an alert()).
  const [status, setStatus] = useState("idle");

  const sendEmail = (event) => {
    event.preventDefault();
    setStatus("sending");

    emailjs.sendForm(serviceCode, templateCode, form.current, userID).then(
      () => {
        form.current.reset();
        setStatus("sent");
      },
      () => setStatus("error"),
    );
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="yoga-form">
      <YogaFormField label="Your name" name="from_name" autoComplete="name" />
      <YogaFormField label="Your email address" name="user_email" type="email" autoComplete="email" />
      <YogaFormField label="Your message" name="message" type="textarea" />

      <button
        type="submit"
        className="yoga-form__submit"
        disabled={"sending" === status}
      >
        Send
      </button>

      <p
        className={`yoga-form__status ${"error" === status ? "yoga-form__status--error" : ""}`}
        role="status"
      >
        {statusMessages[status] ?? ""}
      </p>
    </form>
  );
};

// Visible labels above each field, so the prompt stays on screen while typing.
const YogaFormField = ({ label, name, type = "text", autoComplete }) => {
  const id = `yoga-contact-${name}`;

  return (
    <div className="yoga-form__field">
      <label htmlFor={id} className="yoga-form__label">
        {label}
      </label>
      {"textarea" === type ? (
        <textarea id={id} name={name} rows={6} required className="yoga-form__input" />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          autoComplete={autoComplete}
          required
          className="yoga-form__input"
        />
      )}
    </div>
  );
};

export default YogaContactForm;
