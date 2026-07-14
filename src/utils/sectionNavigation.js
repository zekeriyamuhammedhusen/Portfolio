export const sectionRoutes = {
  home: "/",
  about: "/about",
  projects: "/projects",
  skills: "/skills",
  contact: "/contact",
};

export const pathSections = Object.entries(sectionRoutes).reduce(
  (routes, [section, path]) => ({
    ...routes,
    [path]: section,
  }),
  {}
);

export const scrollToSection = (sectionId, options = {}) => {
  const section = document.getElementById(sectionId);

  if (!section) {
    return;
  }

  section.scrollIntoView({
    behavior: options.behavior || "smooth",
    block: "start",
  });
};

export const navigateToSection = (event, sectionId, onNavigate) => {
  event.preventDefault();

  const path = sectionRoutes[sectionId] || "/";

  if (window.location.pathname !== path) {
    window.history.pushState({}, "", path);
  }

  scrollToSection(sectionId);
  onNavigate?.();
};
