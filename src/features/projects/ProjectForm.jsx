import { useState } from "react";
import { Field, Button, ImageFrame, Stack, Grid, Eyebrow } from "../../ui";

const empty = { title: "", category: "", year: "", description: "", details: [], images: [] };

const readFile = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });

/** Add / edit form. Owns only its draft state; hands the result to onSubmit. */
export default function ProjectForm({ initial = empty, onSubmit, onCancel }) {
  const [draft, setDraft] = useState({ ...empty, ...initial });
  const [detailsText, setDetailsText] = useState(draft.details.join("\n"));
  const [imageUrl, setImageUrl] = useState("");

  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }));
  const addImages = (srcs) => setDraft((d) => ({ ...d, images: [...d.images, ...srcs] }));
  const removeImage = (i) => setDraft((d) => ({ ...d, images: d.images.filter((_, j) => j !== i) }));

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
        <Field label="Title" value={draft.title} onChange={set("title")} required />
        <Grid columns={2} gap={3}>
          <Field label="Category" value={draft.category} onChange={set("category")} />
          <Field label="Year" value={draft.year} onChange={set("year")} />
        </Grid>
        <Field label="Description" multiline value={draft.description} onChange={set("description")} />
        <Field
          label="Details"
          hint="One per line, shown as a bullet list."
          multiline
          value={detailsText}
          onChange={(e) => setDetailsText(e.target.value)}
        />

        <Eyebrow>Images (first one is the cover)</Eyebrow>
        {draft.images.length > 0 && (
          <Grid columns={4} gap={2}>
            {draft.images.map((src, i) => (
              <Stack key={i} gap={1}>
                <ImageFrame src={src} ratio="1 / 1" />
                <Button variant="link" onClick={() => removeImage(i)}>Remove</Button>
              </Stack>
            ))}
          </Grid>
        )}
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
