import { useMemo, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import { SiteNav, Contact } from "../sections";
import { useProjects, ProjectManager, visibleCategories } from "../features/projects";
import { useHideOnScroll } from "../features/navigation";
import { Button } from "../ui";
import { profile, about, approach, skills, categories, seedProjects } from "../data/portfolio";

/** The editor is only included when running locally (npm run dev), never on the published site. */
const EDITABLE = import.meta.env.DEV;

/**
 * Frame shared by every page: top bar, the page itself, and Contact at the end.
 * Pages read the site data with useOutletContext().
 */
export default function Layout() {
  const store = useProjects(seedProjects);
  const [editorOpen, setEditorOpen] = useState(false);
  const projects = EDITABLE ? store.projects : seedProjects;
  const shown = useMemo(() => visibleCategories(categories, projects), [projects]);
  const barHidden = useHideOnScroll();
  const site = { profile, about, approach, skills, projects, categories: shown, allCategories: categories };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav profile={profile} categories={shown} projects={projects} hidden={barHidden} />
      <main id="main">
        <Outlet context={site} />
      </main>
      <Contact profile={profile} tone="dark" />
      <ScrollRestoration />

      {EDITABLE && (
        <>
          <div style={{ position: "fixed", right: 24, bottom: 24, zIndex: 40 }}>
            <Button onClick={() => setEditorOpen(true)}>Edit projects</Button>
          </div>
          <ProjectManager open={editorOpen} onClose={() => setEditorOpen(false)} categories={categories} {...store} />
        </>
      )}
    </>
  );
}
