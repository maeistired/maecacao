import { Page, Heading, Text, Grid, Stack } from "../ui";
import s from "./ProjectIndex.module.css";

const pad = (n) => String(n).padStart(2, "0");

/** Typographic list of projects; hovering or focusing a row previews its main image. */
export default function ProjectIndex({ projects = [], intro }) {
  return (
    <Page id="work" label="Work">
      <Stack gap={5}>
        <Grid columns={2} align="end">
          <Heading variant="serif" accent="Work">Selected</Heading>
          {intro && <Text size="sm">{intro}</Text>}
        </Grid>
        <ol className={s.list}>
          {projects.map((p, i) => {
            const thumb = p.thumb ?? p.images[0]?.src;
            return (
              <li key={p.id} className={s.row}>
                <a href={`#${p.id}`} className={s.link}>
                  <span className={s.num} aria-hidden="true">{pad(i + 1)}</span>
                  <span className={s.title}>{p.title}</span>
                  <span className={s.meta}>{p.category}</span>
                  <span className={`${s.meta} ${s.year}`}>{p.year}</span>
                </a>
                {thumb && <img className={s.thumb} src={thumb} alt="" loading="lazy" />}
              </li>
            );
          })}
        </ol>
      </Stack>
    </Page>
  );
}
