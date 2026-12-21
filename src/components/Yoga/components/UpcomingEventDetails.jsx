"use client";

import { useId, useState } from "react";

// The rest of an event's description, hidden behind a "More info" toggle,
// plus the booking button beside it. The hidden paragraphs are still in the
// page's HTML (just hidden), so search engines can read them.
const UpcomingEventDetails = ({ paragraphs, bookingUrl }) => {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <>
      {paragraphs.length > 0 && (
        <div id={detailsId} hidden={!open} className="yoga__event-description">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      )}

      <div className="yoga__event-actions">
        {paragraphs.length > 0 && (
          <button
            type="button"
            className="yoga__button yoga__button--outline"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen(!open)}
          >
            {open ? "Show less" : "More info"}
            <span
              className={`yoga__chevron ${open ? "yoga__chevron--up" : ""}`}
              aria-hidden="true"
            />
          </button>
        )}

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="yoga__button"
        >
          Book your place
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </>
  );
};

export default UpcomingEventDetails;
