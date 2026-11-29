import { useState } from "react";
import { Field, Button, ImageFrame, Stack, Grid, Eyebrow } from "../../ui";

/** Text fields shown in the form, in order. Add a row here to add a field. */
const FIELDS = [
  { key: "title", label: "Title", required: true },
  { key: "category", label: "Category" },
  { key: "context", label: "Course / organization" },
  { key: "year", label: "Date" },
  { key: "role", label: "Role" },
  { key: "tools", label: "Tools" },
  { key: "description", label: "Summary", multiline: true },
  { key: "brief", label: "Brief / problem", multiline: true },
  { key: "process", label: "Process", multiline: true },
  { key: "accessibility", label: "Accessibility", multiline: true },
  { key: "outcome", label: "Outcome", multiline: true },
  { key: "detailsLabel", label: "List heading", hint: 'e.g. "Print specs", "Deliverables"' },
];

const empty = Object.fromEntries(FIELDS.map((f) => [f.key, ""]));

const readFile = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });

/** Add / edit form. Owns only its draft state; hands the result to onSubmit. */
export default function ProjectForm({ initial, onSubmit, onCancel }) {
  const [draft, setDraft] = useState({ ...empty, details: [], images: [], ...initial });
  const [detailsText, setDetailsText] = useState(draft.details.join("\n"));
  const [imageUrl, setImageUrl] = useState("");

  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }));
  const addImages = (srcs) => setDraft((d) => ({ ...d, images: [...d.images, ...srcs.map((src) => ({ src, alt: "" }))] }));
  const removeImage = (i) => setDraft((d) => ({ ...d, images: d.images.filter((_, j) => j !== i) }));
  const setAlt = (i) => (e) =>
    setDraft((d) => ({ ...d, images: d.images.map((img, j) => (j === i ? { ...img, alt: e.target.value } : img)) }));

  const handleUpload = async (e) => {
    addImages(await Promise.all([...e.target.files].map(readFile)));
    e.target.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const details = detailsText.split("\n").map((l) => l.trim()).filter(Boolean);
    onSubmit({ ...draft, details });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={3}>
        {FIELDS.map(({ key, ...field }) => (
          <Field key={key} {...field} value={draft[key] ?? ""} onChange={set(key)} />
        ))}
        <Field
          label="List items"
          hint="One per line, shown as a bullet list."
          multiline
          value={detailsText}
          onChange={(e) => setDetailsText(e.target.value)}
        />

        <Eyebrow>Images (the first one is the cover)</Eyebrow>
        {draft.images.map((img, i) => (
          <Grid key={i} columns={3} gap={2} align="end">
            <ImageFrame src={img.src} alt={img.alt} ratio="1 / 1" />
            <Field label={`Alt text, image ${i + 1}`} value={img.alt} onChange={setAlt(i)} required />
            <Button variant="link" onClick={() => removeImage(i)}>Remove</Button>
          </Grid>
        ))}
        <Field label="Upload" type="file" accept="image/*" multiple onChange={handleUpload} />
        <Grid columns={2} gap={2} align="end">
          <Field label="Or image URL" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          <Button
            variant="ghost"
            disabled={!imageUrl.trim()}
            onClick={() => { addImages([imageUrl.trim()]); setImageUrl(""); }}
          >
            Add URL
          </Button>
        </Grid>

        <Grid columns={2} gap={2}>
          <Button variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button type="submit">Save project</Button>
        </Grid>
      </Stack>
    </form>
  );
}
