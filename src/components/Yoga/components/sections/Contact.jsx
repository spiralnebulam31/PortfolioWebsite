import YogaSection from "./YogaSection.jsx";
import YogaContactForm from "../YogaContactForm.jsx";
import { yogaEmail } from "../../data/constants.js";

const Contact = ({ tinted }) => (
  <YogaSection id="contact" tinted={tinted}>
    <p className="yoga__contact-intro">
      Email me at{" "}
      <a href={`mailto:${yogaEmail}`} className="yoga__text-link">
        {yogaEmail}
      </a>{" "}
      or send me a message via the contact form below:
    </p>
    <YogaContactForm />
  </YogaSection>
);

export default Contact;
