import YogaSection from "./YogaSection.jsx";
import UpcomingEventDetails from "../UpcomingEventDetails.jsx";
import { upcomingEvents } from "../../data/constants.js";

const Upcoming = ({ tinted }) => (
  <YogaSection id="upcoming" tinted={tinted}>
    <div className="yoga__events">
      {upcomingEvents.map((event) => (
        <article
          key={event.title}
          className="yoga__event"
          aria-labelledby={`event-${event.start}-title`}
        >
          <p className="yoga__event-meta">
            <time dateTime={event.start}>{event.startLabel}</time>
            {" – "}
            <time dateTime={event.end}>{event.endLabel}</time>
            {event.schedule && `, ${event.schedule}`}
          </p>
          <h3 id={`event-${event.start}-title`} className="yoga__event-title">
            {event.title}
          </h3>
          <p className="yoga__event-venue">
            at{" "}
            {event.venueUrl ? (
              <a
                href={event.venueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="yoga__text-link"
              >
                {event.venue}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : (
              event.venue
            )}
          </p>

          {event.tags.length > 0 && (
            <ul className="yoga__event-tags" aria-label="Level">
              {event.tags.map((tag) => (
                <li key={tag} className="yoga__chip yoga__chip--small">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {/* First paragraph always shown as the summary; the rest open
              with "More info". */}
          <p className="yoga__event-summary">{event.description[0]}</p>
          <UpcomingEventDetails
            paragraphs={event.description.slice(1)}
            bookingUrl={event.bookingUrl}
          />
        </article>
      ))}
    </div>
  </YogaSection>
);

export default Upcoming;
