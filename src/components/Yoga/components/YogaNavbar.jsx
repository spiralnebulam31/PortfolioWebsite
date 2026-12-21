"use client";

import { useEffect, useState } from "react";
import { yogaNavLinks } from "../data/constants.js";
import "../styling/YogaNavbar.scss";

const YogaNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // While the mobile menu is open, the page behind it can't scroll, and
  // Escape closes it.
  useEffect(() => {
    if (!mobileOpen) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if ("Escape" === event.key) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <nav className="yoga-navbar" aria-label="Main">
      <div className="yoga-navbar__row">
        {/* Scrolls back to the top without reloading; the real href keeps
            it working (and the address bar clean) without JavaScript. */}
        <a
          href="/my-yoga-journey"
          className="yoga-navbar__brand"
          aria-label="Anastasia Adamoudi, Yoga Teacher, back to top"
          onClick={(event) => {
            event.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0 });
          }}
        >
          <span className="yoga-navbar__name">Anastasia Adamoudi</span>
          <span className="yoga-navbar__divider" aria-hidden="true">|</span>
          <span className="yoga-navbar__role">Yoga Teacher</span>
        </a>

        <ul className="yoga-navbar__links">
          {yogaNavLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="yoga-navbar__link">
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Three bars that turn into an X; stays above the overlay, so it
            doubles as the close button. */}
        <button
          type="button"
          className={`yoga-navbar__toggle ${mobileOpen ? "yoga-navbar__toggle--open" : ""}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="yoga-mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="yoga-navbar__bar" aria-hidden="true" />
          <span className="yoga-navbar__bar" aria-hidden="true" />
          <span className="yoga-navbar__bar" aria-hidden="true" />
        </button>
      </div>

      {mobileOpen && (
        <div id="yoga-mobile-menu" className="yoga-navbar__mobile-menu">
          <ul className="yoga-navbar__mobile-links">
            {yogaNavLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="yoga-navbar__mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default YogaNavbar;
