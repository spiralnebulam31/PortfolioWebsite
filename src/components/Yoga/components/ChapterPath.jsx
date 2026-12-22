"use client";

import { useEffect, useRef, useState } from "react";

// Wraps the About Me chapters and draws a soft dotted path behind them,
// from the bottom of each chapter's text to the top of the next one's, so
// the line always stays close to the words and passes beside the photos
// (each S-curve crosses sides in the gap between two chapters).
//
// Positions come from offsetTop/offsetLeft, which ignore the FadeIn lift,
// so the path is already in its final place while chapters fade in. Only
// drawn from md up; on phones the chapters stack and a short dotted S-curve
// separates them instead (see YogaAboutMe.scss).
const GAP = 16; // px between the path's ends and the text

const ChapterPath = ({ children }) => {
  const containerRef = useRef(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const wide = window.matchMedia("(min-width: 768px)");

    // Offset of an element relative to the container, which is its nearest
    // positioned ancestor (offsetParent).
    const measure = () => {
      if (!wide.matches) {
        setPath("");
        return;
      }

      const texts = [...container.querySelectorAll(".yoga-about__chapter-text")];
      const boxes = texts.map((text) => {
        let top = 0;
        let left = 0;
        for (let node = text; node && node !== container; node = node.offsetParent) {
          top += node.offsetTop;
          left += node.offsetLeft;
        }
        return {
          x: left + text.offsetWidth / 2,
          top,
          bottom: top + text.offsetHeight,
        };
      });

      const segments = [];
      for (let index = 0; index < boxes.length - 1; index++) {
        const from = boxes[index];
        const to = boxes[index + 1];
        const startY = from.bottom + GAP;
        const endY = to.top - GAP;
        const midY = (startY + endY) / 2;
        segments.push(
          `M ${from.x} ${startY} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${endY}`,
        );
      }
      setPath(segments.join(" "));
    };

    // ResizeObserver also fires once straight away, giving the first path.
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    wide.addEventListener("change", measure);

    return () => {
      observer.disconnect();
      wide.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div ref={containerRef} className="yoga-about__journey">
      {path && (
        <svg className="yoga-about__path" aria-hidden="true" focusable="false">
          <path d={path} />
        </svg>
      )}
      {children}
    </div>
  );
};

export default ChapterPath;
