import { useState } from "react";
import { Panel, ListRow, ImageFrame, Button, Stack, Text } from "../../ui";
import ProjectForm from "./ProjectForm";

/**
 * Editor drawer: list, reorder, add, edit, delete.
 * Receives the actions from useProjects, so it isn't tied to how projects are stored.
 */
export default function ProjectManager({ open, onClose, projects, add, update, remove, move, saveFailed }) {
  const [editing, setEditing] = useState(null); // null | "new" | project id

  const current = projects.find((p) => p.id === editing);
  const close = () => setEditing(null);

  const submit = (data) => {
    editing === "new" ? add(data) : update(editing, data);
    close();
  };

  return (
    <Panel
      open={open}
      title={editing ? (editing === "new" ? "New project" : "Edit project") : "Projects"}
      actions={<Button variant="link" onClick={onClose}>Close</Button>}
    >
      {saveFailed && <Text size="sm">⚠ Couldn't save. Images may be too large; try image URLs instead.</Text>}

      {editing ? (
        <ProjectForm key={editing} initial={current} onSubmit={submit} onCancel={close} />
      ) : (
        <Stack gap={4}>
          <div>
            {projects.map((p, i) => (
              <ListRow
                key={p.id}
                leading={<div style={{ width: 44 }}><ImageFrame src={p.images[0]} ratio="1 / 1" /></div>}
                title={p.title}
                subtitle={[p.category, p.year].filter(Boolean).join(" · ")}
                actions={
                  <>
                    <Button variant="link" aria-label="Move up" disabled={i === 0} onClick={() => move(p.id, -1)}>↑</Button>
                    <Button variant="link" aria-label="Move down" disabled={i === projects.length - 1} onClick={() => move(p.id, 1)}>↓</Button>
                    <Button variant="link" onClick={() => setEditing(p.id)}>Edit</Button>
                    <Button variant="link" onClick={() => confirm(`Delete "${p.title}"?`) && remove(p.id)}>Delete</Button>
                  </>
                }
              />
            ))}
          </div>
          <Button onClick={() => setEditing("new")}>+ Add project</Button>
        </Stack>
      )}
    </Panel>
  );
}
