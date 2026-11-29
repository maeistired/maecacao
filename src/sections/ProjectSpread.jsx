import { Page, Heading, Eyebrow, Text, BulletList, ImageFrame, Numeral, Stack, FactList } from "../ui";
import s from "./ProjectSpread.module.css";

/**
 * Case study: summary + image collage, then brief → process → accessibility → outcome.
 * `reverse` flips the top spread. Any empty field is simply not shown.
 */
export default function ProjectSpread({ project, number, reverse = false }) {
  const [lead, ...rest] = project.images;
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
          </Stack>
          <div className={s.collage}>
            <div className={s.lead}>
              <ImageFrame src={lead?.src} alt={lead?.alt} ratio="4 / 3" />
            </div>
            {rest.slice(0, 4).map((img, i) => (
              <ImageFrame key={i} src={img.src} alt={img.alt} ratio="1 / 1" />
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
