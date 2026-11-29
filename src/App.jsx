import { useState } from "react";
import { Hero, Approach, IndexSection, ProjectGrid, ProjectSpread, ProjectFeature, Skills, Contact } from "./sections";
import { useProjects, ProjectManager } from "./features/projects";
import { Button } from "./ui";
import { profile, approach, skills, seedProjects } from "./data/portfolio";

/** The editor is only included when running locally (npm run dev), never on the published site. */
const EDITABLE = import.meta.env.DEV;

export default function App() {
  const store = useProjects(seedProjects);
  const [editorOpen, setEditorOpen] = useState(false);
  const projects = EDITABLE ? store.projects : seedProjects;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <main id="main">
        <Hero profile={profile} />
        <IndexSection
          title="Contents"
          items={projects.map((p) => ({ title: p.title, subtitle: p.category, href: `#${p.id}` }))}
        />
        <ProjectGrid projects={projects} intro="Selected projects in print production, typography, layout, branding and accessible web design." />
        {projects.map((p, i) => (
          p.layout === "feature" ? (
            <ProjectFeature key={p.id} project={p} number={i + 1} />
          ) : (
            <ProjectSpread key={p.id} project={p} number={i + 1} reverse={i % 2 === 1} />
          )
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
