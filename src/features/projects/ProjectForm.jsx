import { useState } from "react";
import { Field, Button, ImageFrame, Stack, Grid, Eyebrow } from "../../ui";
import s from "./ProjectForm.module.css";

/** Text fields shown in the form, in order. Add a row here to add a field. */
const FIELDS = [
  { key: "title", label: "Title", required: true },
  { key: "group", label: "Group (business pieces only)", hint: 'e.g. "Brand", "Packaging", "Social", "Web"' },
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
export default function ProjectForm({ initial, categories = [], onSubmit, onCancel }) {
  const [draft, setDraft] = useState({ ...empty, details: [], images: [], categories: [], tags: [], made: [], ...initial });
  const [detailsText, setDetailsText] = useState(draft.details.join("\n"));
  const [tagsText, setTagsText] = useState(draft.tags.join(", "));
  const [madeText, setMadeText] = useState(draft.made.join(", "));
  const toggleCategory = (id) => (e) =>
    setDraft((d) => ({
      ...d,
      categories: e.target.checked ? [...d.categories, id] : d.categories.filter((c) => c !== id),
    }));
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
    const split = (text) => text.split(",").map((t) => t.trim()).filter(Boolean);
    onSubmit({ ...draft, details, tags: split(tagsText), made: split(madeText) });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={3}>
        <fieldset className={s.categories}>
          <legend>Categories (the first one ticked is its home)</legend>
          {categories.map((c) => (
            <label key={c.id}>
              <input type="checkbox" checked={draft.categories.includes(c.id)} onChange={toggleCategory(c.id)} />
              {c.title}
            </label>
          ))}
        </fieldset>
        <Field
          label="Skills"
          hint="Comma-separated, most important first, e.g. Brand Identity, Page Layout"
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
        />
        <Field
          label="What I made"
          hint="Comma-separated, e.g. Logo, Posters, Website"
          value={madeText}
          onChange={(e) => setMadeText(e.target.value)}
        />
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
