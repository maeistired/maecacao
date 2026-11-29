/**
 * The site outline shown in the sidebar: every project, and the parts of each case study.
 * ProjectFeature uses partId() for its anchors, so the sidebar links and the page always match.
 */
export const partId = (projectId, part) => `${projectId}-${part}`;

const WRITE_UP = [
  ["brief", "Brief"],
  ["process", "Process"],
  ["accessibility", "Accessibility"],
  ["outcome", "Outcome"],
];

export function projectParts(project) {
  const parts = [{ id: project.id, label: "Overview" }];
  const count = project.images.length;
  // same default placement as ProjectFeature: first → hero, last (of 3+) → aside, the rest → band
  const place = (img, i) => img.place ?? (i === 0 ? "hero" : i === count - 1 && count > 2 ? "aside" : "band");
  if (project.images.some((img, i) => place(img, i) === "band")) {
    parts.push({ id: partId(project.id, "work"), label: project.bandTitle || "The work" });
  }
  for (const [key, label] of WRITE_UP) {
    if (project[key]) parts.push({ id: partId(project.id, key), label });
  }
  return parts;
}

export const buildOutline = (projects) =>
  projects.map((p, i) => ({ id: p.id, title: p.title, number: i + 1, tint: p.tint, parts: projectParts(p) }));
