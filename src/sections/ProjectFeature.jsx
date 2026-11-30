import { useState } from "react";
import { Page, Heading, Eyebrow, Text, BulletList, TextLink, Numeral, Stack, FactList, Bleed, Figure } from "../ui";
import { partId } from "../features/navigation";
import { tagLine, paths } from "../features/projects";
import { ImageViewer } from "../features/viewer";
import s from "./ProjectFeature.module.css";

/**
 * Editorial case study, used for every project.
 * Where each image goes: images[0] → wide hero · last → pinned beside the write-up · the rest → tinted band.
 * An image can override this with place: "hero" | "band" | "aside" | "story" (story = inside the write-up).
 * Optional project fields: tint (band colour), bandInk (band text colour), bandTitle,
 * bandColumns (defaults to one column per band image).
 * Optional image fields: caption; wide: true to span the whole band row.
 * Every hero shares one height (--hero-h in the CSS) and is never cropped, so give it its true ratio.
 * Optional: stage (panel colour) and stageInk to centre the piece on a coloured panel.
 */
const defaultPlace = (i, count) => (i === 0 ? "hero" : i === count - 1 && count > 2 ? "aside" : "band");

/**
 * headingAs: "h2" when the write-up shares a page (the Work and About pages). number: optional index. pageLink: add a link to
 * the project's own page.
 */
export default function ProjectFeature({ project, number, headingAs = "h1", pageLink = false }) {
  const placed = project.images.map((img, i) => ({ ...img, place: img.place ?? defaultPlace(i, project.images.length) }));
  const at = (place) => placed.filter((img) => img.place === place);
  const [hero] = at("hero");
  const [aside] = at("aside");
  const band = at("band");
  const story = at("story");
  const links = (project.links ?? []).filter((l) => l.href);
  // Every image opens in the viewer, which steps through them in reading order.
  const gallery = [hero, ...band, aside, ...story].filter((img) => img?.src);
  const [viewing, setViewing] = useState(null);
  const open = (img) => () => setViewing(gallery.indexOf(img));

  return (
    <Page id={project.id} label={tagLine(project)} meta={project.year}>
      <div className={s.intro}>
        <Stack gap={4}>
          {number != null && <Numeral value={number} size="lg" />}
          <Stack gap={1}>
            <Heading as={headingAs} accent={project.title} />
            <Eyebrow>{project.context}</Eyebrow>
          </Stack>
        </Stack>
        <Stack gap={4}>
          <Text size="lg">{project.description}</Text>
          <FactList
            items={[
              { label: "Role", value: project.role },
              { label: "Tools", value: project.tools },
            ]}
            columns={2}
          />
          {links.map((l) => (
            <Stack key={l.href} gap={1}>
              <TextLink href={l.href}>{l.label}</TextLink>
              {l.note && <Text size="sm">{l.note}</Text>}
            </Stack>
          ))}
          {pageLink && <TextLink to={paths.project(project.id)}>Open project page</TextLink>}
        </Stack>
      </div>

      {hero && !hero.stage && (
        <div className={s.hero}>
          <div className={s.heroPiece} style={{ "--ratio": hero.ratio ?? "16 / 9" }}>
            <Figure {...hero} ratio={hero.ratio ?? "16 / 9"} onOpen={open(hero)} />
          </div>
        </div>
      )}
      {hero?.stage && (
        <div
          className={`${s.hero} ${s.stage}`}
          style={{ "--stage": hero.stage, ...(hero.stageInk && { "--ink": hero.stageInk, color: hero.stageInk }) }}
        >
          <div className={s.stagePiece} style={{ "--ratio": hero.ratio ?? "4 / 5" }}>
            <Figure {...hero} lifted onOpen={open(hero)} />
          </div>
        </div>
      )}

      {band.length > 0 && (
        <Bleed id={partId(project.id, "work")} tint={project.tint} ink={project.bandInk}>
          <Stack gap={5}>
            {project.bandTitle && <Heading as={headingAs === "h1" ? "h2" : "h3"} size="md">{project.bandTitle}</Heading>}
            <div className={s.band} style={{ "--count": project.bandColumns ?? (band.filter((item) => !item.wide).length || 1) }}>
              {band.map((item, i) => (
                <div key={i} className={item.wide ? s.wide : undefined}>
                  <Figure {...item} ratio={item.ratio ?? "4 / 5"} lifted onOpen={open(item)} />
                </div>
              ))}
            </div>
          </Stack>
        </Bleed>
      )}

      <div className={`${s.story} ${aside ? "" : s.solo}`}>
        {aside && (
          <div className={s.aside}>
            <Figure {...aside} ratio={aside.ratio ?? "4 / 5"} lifted onOpen={open(aside)} />
          </div>
        )}
        <Stack gap={5}>
          <FactList
            items={[
              { id: partId(project.id, "brief"), label: "Brief", value: project.brief },
              { id: partId(project.id, "process"), label: "Process", value: project.process },
              { id: partId(project.id, "accessibility"), label: "Accessibility", value: project.accessibility },
              { id: partId(project.id, "outcome"), label: "Outcome", value: project.outcome },
            ]}
            columns={1}
          />
          {story.map((item, i) => (
            <Figure key={i} {...item} ratio={item.ratio ?? "1 / 1"} onOpen={open(item)} />
          ))}
          {project.details.length > 0 && (
            <Stack gap={2}>
              <Eyebrow accent>{project.detailsLabel || "Highlights"}</Eyebrow>
              <BulletList items={project.details} />
            </Stack>
          )}
        </Stack>
      </div>
      {viewing !== null && (
        <ImageViewer images={gallery} index={viewing} onIndex={setViewing} onClose={() => setViewing(null)} />
      )}
    </Page>
  );
}
