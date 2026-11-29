const KEY = "portfolio.projects.v2";

/** Fill missing fields and upgrade plain-string images to { src, alt }. */
export function normalize(project) {
  return {
    details: [],
    ...project,
    images: (project.images ?? []).map((img) => (typeof img === "string" ? { src: img, alt: "" } : img)),
  };
}

export function loadProjects(fallback) {
  try {
    const raw = localStorage.getItem(KEY);
    return (raw ? JSON.parse(raw) : fallback).map(normalize);
  } catch {
    return fallback.map(normalize);
  }
}

/** Returns false if the browser refused (usually quota exceeded by large uploaded images). */
export function saveProjects(projects) {
  try {
    localStorage.setItem(KEY, JSON.stringify(projects));
    return true;
  } catch {
    return false;
  }
}
