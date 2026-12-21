"use client";

import { useRef } from "react";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import CloseIcon from "../shared/CloseIcon.jsx";
import "../shared/Modal.scss";
import { linkify } from "../../utils/linkify.jsx";
import "./ProjectModal.scss";

// A single shared modal, reused for whichever project is currently selected
// (see Projects.jsx) — only renders the sections a given project actually
// has data for, since lighter entries may not have a full
// challenge/solution/learnings/techStack breakdown.
const ProjectModal = ({ project, onClose }) => {
  // react-responsive-modal focuses the first tabbable element on open, which
  // for most projects is the Code/Website links at the very bottom — so the
  // modal opened scrolled to the end. Focusing the title instead keeps it at
  // the top, and screen readers start reading from the project name.
  const titleRef = useRef(null);
  const description = project?.description ?? {};
  const hasLinks =
    project &&
    (project.repoLink || project.repoLink2 || project.privateRepo || project.websiteLink || project.articleLink || project.videoLink);

  return (
    <Modal
      open={!!project}
      onClose={onClose}
      center
      initialFocusRef={titleRef}
      closeIcon={<CloseIcon label="Close project details" />}
      classNames={{
        overlay: "modal__overlay",
        modal: "modal__panel",
      }}
      ariaLabelledby="project-modal-title"
    >
      {project && (
        <div className="modal__body project-modal">
          <div className="project-modal__image-border">
            <img
              src={project.image.src}
              alt={project.image.alt}
              className="project-modal__image"
            />
          </div>

          <h2 id="project-modal-title" className="project-modal__name" ref={titleRef} tabIndex={-1}>
            {project.name}
          </h2>

          {project.date && <p className="project-modal__date">{project.date}</p>}

          <p className="project-modal__summary">{linkify(description.summary, "project-modal__text-link")}</p>

          {description.challenge && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title">The challenge</h3>
              <p>{linkify(description.challenge, "project-modal__text-link")}</p>
            </div>
          )}

          {description.solution && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title">The solution</h3>
              <p>{linkify(description.solution, "project-modal__text-link")}</p>
            </div>
          )}

          {description.learnings && description.learnings.length > 0 && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title">Key takeaways</h3>
              <ul className="project-modal__list">
                {description.learnings.map((learning, idx) => (
                  <li key={idx}>★ {linkify(learning, "project-modal__text-link")}</li>
                ))}
              </ul>
            </div>
          )}

          {description.roadmap && description.roadmap.length > 0 && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title">Roadmap</h3>
              <ul className="project-modal__list">
                {description.roadmap.map((item, idx) => (
                  <li key={idx}>★ {linkify(item, "project-modal__text-link")}</li>
                ))}
              </ul>
            </div>
          )}

          {project.techStack && project.techStack.length > 0 && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title">Technologies used</h3>
              <ul className="project-modal__list project-modal__list--inline">
                {project.techStack.map((tech, idx) => (
                  <li key={idx}>★ {tech}</li>
                ))}
              </ul>
            </div>
          )}

          {project.status && (
            <p className="project-modal__status">
              <strong>Status:</strong> {project.status}
            </p>
          )}

          {hasLinks && (
            <div className="project-modal__links">
              {project.repoLink && (
                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="project-modal__link">
                  Code
                </a>
              )}
              {project.repoLink2 && (
                <a href={project.repoLink2} target="_blank" rel="noopener noreferrer" className="project-modal__link">
                  {project.repoLink2Label ?? "More Code"}
                </a>
              )}
              {project.privateRepo && (
                <span className="project-modal__link project-modal__link--private">
                  Code: private repo
                </span>
              )}
              {project.websiteLink && (
                <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="project-modal__link">
                  Website
                </a>
              )}
              {project.articleLink && (
                <a href={project.articleLink} target="_blank" rel="noopener noreferrer" className="project-modal__link">
                  Article
                </a>
              )}
              {project.videoLink && (
                <a href={project.videoLink} target="_blank" rel="noopener noreferrer" className="project-modal__link">
                  Video
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default ProjectModal;
