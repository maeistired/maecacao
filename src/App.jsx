import { useState } from "react";
import { Hero, IndexSection, ProjectGrid, ProjectSpread, Contact } from "./sections";
import { useProjects, ProjectManager } from "./features/projects";
import { Button } from "./ui";
import { profile, seedProjects } from "./data/portfolio";

export default function App() {
  const store = useProjects(seedProjects);
  const [editorOpen, setEditorOpen] = useState(false);
  const { projects } = store;

  return (
    <>
      <main>
        <Hero profile={profile} />
        <IndexSection items={projects.map((p) => ({ title: p.title, subtitle: p.category, href: `#${p.id}` }))} />
        <ProjectGrid projects={projects} intro="A curated selection of recent work." />
        {projects.map((p, i) => (
          <ProjectSpread key={p.id} project={p} number={i + 1} reverse={i % 2 === 1} />
        ))}
        <Contact profile={profile} />
      </main>

      <div style={{ position: "fixed", right: 24, bottom: 24 }}>
        <Button onClick={() => setEditorOpen(true)}>Edit projects</Button>
      </div>
      <ProjectManager open={editorOpen} onClose={() => setEditorOpen(false)} {...store} />
    </>
  );
}
