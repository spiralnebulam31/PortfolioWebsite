import YogaSection from "./YogaSection.jsx";
import { yogaQualifications } from "../../data/constants.js";

const Qualifications = ({ tinted }) => (
  <YogaSection id="qualifications" tinted={tinted}>
    <ul className="yoga__chips" aria-label="Qualifications">
      {yogaQualifications.map((qualification) => (
        <li key={qualification} className="yoga__chip">
          {qualification}
        </li>
      ))}
    </ul>
  </YogaSection>
);

export default Qualifications;
