/** Lookups over the project list and the categories. Pure functions, shared by pages, sidebar and build script. */

export const projectsIn = (projects, categoryId) =>
  projects.filter((p) => (p.categories ?? []).includes(categoryId));

/** Categories that have at least one project, in data order. */
export const visibleCategories = (categories, projects) =>
  categories.filter((c) => projectsIn(projects, c.id).length > 0);

/** The project marked as featured for a category, or the first one in it. */
export const featuredFor = (category, projects) => {
  const inCat = projectsIn(projects, category.id);
  return inCat.find((p) => p.id === category.featured) ?? inCat[0] ?? null;
};

/** A project's home category: the first one it lists. */
export const homeCategory = (project, categories) =>
  categories.find((c) => c.id === project.categories?.[0]) ?? null;

/** Previous and next project within the project's home category (wrapping is not applied). */
export const neighbours = (project, projects, categories) => {
  const home = homeCategory(project, categories);
  const list = home ? projectsIn(projects, home.id) : projects;
  const i = list.findIndex((p) => p.id === project.id);
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null };
};

/** The project's top skills for lists and labels: the first three tags. */
export const tagLine = (project) => (project.tags ?? []).slice(0, 3).join(" · ");

/** URLs used by the router links and the build-time page copies. */
export const paths = {
  home: "/",
  work: "/work",
  category: (id) => `/work/${id}`,
  project: (id) => `/projects/${id}`,
  about: "/about",
};
