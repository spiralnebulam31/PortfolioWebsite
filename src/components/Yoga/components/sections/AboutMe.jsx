import YogaSection from "./YogaSection.jsx";
import PhotoCluster from "../PhotoCluster.jsx";
import FadeIn from "../FadeIn.jsx";
import ChapterPath from "../ChapterPath.jsx";
import {
  aboutIntro,
  aboutChapters,
  beyondTheMat,
} from "../../data/aboutMe.js";
import "../../styling/YogaAboutMe.scss";

// Phones only: a short dotted gold S-curve between stacked chapters, the
// same shape as the path that links the chapters from md up. It alternates
// direction (--flip), so it zigzags down the page like the desktop path.
const Connector = ({ flip }) => (
  <svg
    className={`yoga-about__connector ${flip ? "yoga-about__connector--flip" : ""}`}
    viewBox="0 0 48 72"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M6 3 C 6 36, 42 36, 42 69" />
  </svg>
);

const AboutMe = ({ tinted }) => (
  <YogaSection id="about-me" tinted={tinted}>
    <div className="yoga-about">
      <FadeIn className="yoga-about__intro">
        <p className="yoga-about__greeting">{aboutIntro.greeting}</p>
        <p className="yoga-about__intro-text">{aboutIntro.text}</p>
      </FadeIn>

      {/* The journey, as chapters rather than a strict timeline. Photos
          alternate sides from md up, with a dotted path joining the text. */}
      <ChapterPath>
      <ol className="yoga-about__chapters">
        {aboutChapters.map((chapter, index) => (
          <li key={chapter.title} className="yoga-about__chapter-item">
            {index > 0 && <Connector flip={index % 2 === 0} />}
            <FadeIn
              className={`yoga-about__chapter ${index % 2 === 1 ? "yoga-about__chapter--reverse" : ""}`}
            >
              <PhotoCluster photos={chapter.photos} />
              <div className="yoga-about__chapter-text">
                <p className="yoga-about__when">{chapter.when}</p>
                <h3 className="yoga-about__chapter-title">{chapter.title}</h3>
                {chapter.text.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="yoga-about__paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
      </ChapterPath>

      <FadeIn className="yoga-about__beyond">
        <h3 className="yoga-about__beyond-heading">{beyondTheMat.title}</h3>
        <p className="yoga-about__beyond-lead">{beyondTheMat.lead}</p>
        <ul className="yoga-about__beyond-list">
          {beyondTheMat.items.map((item) => (
            <li key={item.text}>
              {item.text}
              {item.link && (
                <>
                  {" · "}
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yoga__text-link"
                  >
                    {item.link.label}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </>
              )}
              {/* Hidden from screen readers, which would read its name out. */}
              <span className="yoga-about__beyond-emoji" aria-hidden="true">
                {item.emoji}
              </span>
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  </YogaSection>
);

export default AboutMe;
