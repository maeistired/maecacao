import { useEffect, useState } from "react";
import { Panel, ListRow, ImageFrame, Button, Stack, Text, Grid } from "../../ui";
import ProjectForm from "./ProjectForm";
import { tagLine } from "./selectors";

/**
 * Editor drawer: list, reorder, add, edit, delete, reset, export.
 * Receives the actions from useProjects, so it isn't tied to how projects are stored.
 */
export default function ProjectManager({ open, onClose, categories = [], projects, add, update, remove, move, reset, saveFailed }) {
  const [editing, setEditing] = useState(null); // null | "new" | project id
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const current = projects.find((p) => p.id === editing);
  const close = () => setEditing(null);

  const submit = (data) => {
    editing === "new" ? add(data) : update(editing, data);
    close();
  };

  const copyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(projects, null, 2));
    setCopied(true);
  };

  return (
    <Panel
      open={open}
      title={editing ? (editing === "new" ? "New project" : "Edit project") : "Projects"}
      actions={<Button variant="link" onClick={onClose}>Close</Button>}
    >
      {saveFailed && <Text size="sm">⚠ Couldn't save. Images may be too large; try image URLs instead.</Text>}

      {editing ? (
        <ProjectForm key={editing} initial={current} categories={categories} onSubmit={submit} onCancel={close} />
      ) : (
        <Stack gap={4}>
          <div>
            {projects.map((p, i) => (
              <ListRow
                key={p.id}
                leading={<div style={{ width: 44 }}><ImageFrame src={p.images[0]?.src} alt="" ratio="1 / 1" /></div>}
                title={p.title}
                subtitle={[tagLine(p), p.year].filter(Boolean).join(" · ")}
                actions={
                  <>
                    <Button variant="link" aria-label={`Move ${p.title} up`} disabled={i === 0} onClick={() => move(p.id, -1)}>↑</Button>
                    <Button variant="link" aria-label={`Move ${p.title} down`} disabled={i === projects.length - 1} onClick={() => move(p.id, 1)}>↓</Button>
                    <Button variant="link" aria-label={`Edit ${p.title}`} onClick={() => setEditing(p.id)}>Edit</Button>
                    <Button variant="link" aria-label={`Delete ${p.title}`} onClick={() => confirm(`Delete "${p.title}"?`) && remove(p.id)}>Delete</Button>
                  </>
                }
              />
            ))}
          </div>
          <Button onClick={() => setEditing("new")}>+ Add project</Button>
          <Grid columns={2} gap={2}>
            <Button variant="ghost" onClick={copyJson}>{copied ? "Copied" : "Copy JSON"}</Button>
            <Button variant="ghost" onClick={() => confirm("Discard local edits and reload projects from the code?") && reset()}>
              Reset to defaults
            </Button>
          </Grid>
          <Text size="sm">
            Edits are saved in this browser only. To publish, click Copy JSON and paste it over seedProjects in src/data/portfolio.js.
          </Text>
        </Stack>
      )}
    </Panel>
  );
}
