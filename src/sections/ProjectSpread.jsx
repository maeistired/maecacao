import { Page, Heading, Eyebrow, Text, BulletList, ImageFrame, VideoFrame, TextLink, Numeral, Stack, FactList } from "../ui";

/**
 * media item: { src, alt } for images, { type: "video", src, captions, alt } for video.
 * Optional: ratio (e.g. "11 / 17") to show the whole piece uncropped; wide: true to span the full collage width.
 */
const Media = ({ item, ratio }) =>
  item?.type === "video" ? (
    <VideoFrame src={item.src} captions={item.captions} title={item.alt} ratio={item.ratio} />
  ) : (
    <ImageFrame src={item?.src} alt={item?.alt} ratio={item?.ratio ?? ratio} />
  );
import s from "./ProjectSpread.module.css";

/**
 * Case study: summary + image collage, then brief → process → accessibility → outcome.
 * `reverse` flips the top spread. Any empty field is simply not shown.
 */
export default function ProjectSpread({ project, number, reverse = false }) {
  const [lead, ...rest] = project.images;
  const links = (project.links ?? []).filter((l) => l.href);
  return (
    <Page id={project.id} label={project.category} meta={project.year}>
      <Stack gap={6}>
        <div className={`${s.spread} ${reverse ? s.reverse : ""}`}>
          <Stack gap={4}>
            <Numeral value={number} size="lg" />
            <Stack gap={1}>
              <Heading accent={project.title} />
              <Eyebrow>{project.context}</Eyebrow>
            </Stack>
            <Text>{project.description}</Text>
            <FactList
              items={[
                { label: "Role", value: project.role },
                { label: "Tools", value: project.tools },
              ]}
              columns={2}
            />
            {project.details.length > 0 && (
              <Stack gap={2}>
                <Eyebrow accent>{project.detailsLabel || "Highlights"}</Eyebrow>
                <BulletList items={project.details} />
              </Stack>
            )}
            {links.length > 0 && (
              <Stack gap={2}>
                {links.map((l) => (
                  <Stack key={l.href} gap={1}>
                    <TextLink href={l.href}>{l.label}</TextLink>
                    {l.note && <Text size="sm">{l.note}</Text>}
                  </Stack>
                ))}
              </Stack>
            )}
          </Stack>
          <div className={s.collage}>
            <div className={s.lead}>
              <Media item={lead} ratio="4 / 3" />
            </div>
            {rest.slice(0, 4).map((item, i) => (
              <div key={i} className={item.wide ? s.lead : undefined}>
                <Media item={item} ratio="1 / 1" />
              </div>
            ))}
          </div>
        </div>
        <FactList
          items={[
            { label: "Brief", value: project.brief },
            { label: "Process", value: project.process },
            { label: "Accessibility", value: project.accessibility },
            { label: "Outcome", value: project.outcome },
          ]}
          columns={2}
        />
      </Stack>
    </Page>
  );
}
