"use client";

import { MotionConfig, motion } from "framer-motion";

// Gently fades and lifts its content in the first time it scrolls into
// view. reducedMotion="user": when the visitor's device asks for reduced
// motion, the lift is skipped and only the soft fade remains. The same
// element renders either way, so server and browser HTML always match.
const FadeIn = ({ as = "div", className, children }) => {
  const Tag = motion[as];

  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
};

export default FadeIn;
