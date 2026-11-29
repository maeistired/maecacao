const KEY = "portfolio.projects.v1";

export function loadProjects(fallback) {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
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
