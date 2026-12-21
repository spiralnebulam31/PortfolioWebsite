import YogaSection from "./YogaSection.jsx";
import { teachingApproachIntro, teachingPrinciples } from "../../data/constants.js";

const TeachingApproach = ({ tinted }) => (
  <YogaSection id="teaching-approach" tinted={tinted}>
    <p className="yoga__intro">{teachingApproachIntro}</p>

    <ul className="yoga__cards">
      {teachingPrinciples.map((principle) => (
        <li key={principle.title} className="yoga__card">
          <h3 className="yoga__card-title">{principle.title}</h3>
          <p className="yoga__card-text">{principle.text}</p>
        </li>
      ))}
    </ul>
  </YogaSection>
);

export default TeachingApproach;
