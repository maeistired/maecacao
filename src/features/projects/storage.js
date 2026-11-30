const KEY = "portfolio.projects.v5";

/** Fill missing fields and upgrade plain-string images to { src, alt }. */
export function normalize(project) {
  return {
    details: [],
    categories: [],
    tags: [],
    made: [],
    ...project,
    images: (project.images ?? []).map((img) => (typeof img === "string" ? { src: img, alt: "" } : img)),
  };
}

/** Short fingerprint of the seed data, so browser edits are dropped once the data file changes. */
const fingerprint = (seed) => {
  const text = JSON.stringify(seed);
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return String(h);
};

export function loadProjects(seed) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    const projects = saved?.seed === fingerprint(seed) ? saved.projects : seed;
    return projects.map(normalize);
  } catch {
    return seed.map(normalize);
  }
}

/** Returns false if the browser refused (usually quota exceeded by large uploaded images). */
export function saveProjects(projects, seed) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ seed: fingerprint(seed), projects }));
    return true;
  } catch {
    return false;
  }
}
