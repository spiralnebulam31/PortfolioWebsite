"use client";

import { useEffect, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../constants/projects.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import "./Projects.scss";

// Each project gets a shareable link: /?project=<id>. The URL is the single
// source of truth for which project is open: opening a project writes its id
// into the URL, closing removes it, and loading a page with the param opens
// that project straight away.
const PROJECT_PARAM = "project";

const getProjectIdFromUrl = () =>
  new URLSearchParams(window.location.search).get(PROJECT_PARAM);

// history.replaceState doesn't fire any event, so notify subscribers
// ourselves; popstate covers the browser's back/forward buttons.
const urlListeners = new Set();

const subscribeToUrl = (listener) => {
  urlListeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    urlListeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
};

const setProjectInUrl = (id) => {
  const url = new URL(window.location.href);
  if (id) {
    url.searchParams.set(PROJECT_PARAM, id);
    // Drop any section hash (e.g. #projects left by a navbar click) so the
    // shareable link is just /?project=<id>.
    url.hash = "";
  } else {
    url.searchParams.delete(PROJECT_PARAM);
  }
  window.history.replaceState(window.history.state, "", url);
  urlListeners.forEach((listener) => listener());
};

const Projects = () => {
  // The server snapshot is null (no modal in the HTML), so hydration matches;
  // the client then re-renders with whatever project the URL names.
  const selectedId = useSyncExternalStore(
    subscribeToUrl,
    getProjectIdFromUrl,
    () => null,
  );
  const selectedProject = projects.find((project) => project.id === selectedId) ?? null;

  // When the page is opened from a shared project link, bring the projects
  // section into view so closing the modal leaves the visitor next to its card.
  useEffect(() => {
    if (projects.some((project) => project.id === getProjectIdFromUrl())) {
      document.getElementById("projects")?.scrollIntoView();
    }
  }, []);

  const openProject = (project) => setProjectInUrl(project.id);
  const closeProject = () => setProjectInUrl(null);

  return (
    <section id="projects" className="projects">
      <div className="projects__section">
        <div className="projects__container">
            <p className="projects__eyebrow">
              A look at
            </p>
            <h2 className="projects__heading">
              My Projects
            </h2>

          <div className="projects__grid-wrap">
            <div className="projects__grid">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="projects__grid-item"
                  initial={{
                    opacity: 0,
                    translateX: index % 2 === 0 ? -100 : 100,
                    translateY: -100,
                  }}
                  whileInView={{
                    opacity: 1,
                    translateX: 0,
                    translateY: 0,
                    transition: {
                      duration: 0.8,
                      delay: index * 0.2,
                    },
                  }}
                  viewport={{ once: true }}
                >
                  <ProjectCard
                    {...project}
                    onOpen={() => openProject(project)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeProject} />
    </section>
  );
}

export default Projects;
