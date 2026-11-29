import { useMemo, useState } from "react";
import { Hero, Approach, ProjectIndex, ProjectFeature, Skills, Contact, SiteNav } from "./sections";
import { useProjects, ProjectManager } from "./features/projects";
import { buildOutline, useActiveSection, useHideOnScroll } from "./features/navigation";
import { Button } from "./ui";
import { profile, approach, skills, seedProjects } from "./data/portfolio";

/** The editor is only included when running locally (npm run dev), never on the published site. */
const EDITABLE = import.meta.env.DEV;

export default function App() {
  const store = useProjects(seedProjects);
  const [editorOpen, setEditorOpen] = useState(false);
  const projects = EDITABLE ? store.projects : seedProjects;
  const outline = useMemo(() => buildOutline(projects), [projects]);
  const sectionIds = useMemo(
    () => ["about", "work", ...outline.flatMap((p) => p.parts.map((part) => part.id)), "approach", "skills", "contact"],
    [outline]
  );
  const active = useActiveSection(sectionIds);
  const barHidden = useHideOnScroll();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav profile={profile} outline={outline} active={active} hidden={barHidden} />
      <main id="main">
        <Hero profile={profile} />
        <ProjectIndex projects={projects} intro="Selected projects in print production, typography, layout, branding and accessible web design." />
        {projects.map((p, i) => (
          <ProjectFeature key={p.id} project={p} number={i + 1} />
        ))}
        <Approach {...approach} />
        <Skills groups={skills} />
        <Contact profile={profile} />
      </main>

      {EDITABLE && (
        <>
          <div style={{ position: "fixed", right: 24, bottom: 24 }}>
            <Button onClick={() => setEditorOpen(true)}>Edit projects</Button>
          </div>
          <ProjectManager open={editorOpen} onClose={() => setEditorOpen(false)} {...store} />
        </>
      )}
    </>
  );
}
