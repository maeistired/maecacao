import { Page, Heading, Eyebrow, Text, BulletList, TextLink, Numeral, Stack, FactList, Bleed, Figure } from "../ui";
import s from "./ProjectFeature.module.css";

/**
 * Editorial case study for projects with strong visuals (opt in with layout: "feature").
 * images[0] → wide hero · middle images → tinted comparison band · last image → pinned beside the write-up.
 * Optional project fields: tint (band colour), bandTitle. Optional image field: caption.
 */
export default function ProjectFeature({ project, number }) {
  const [hero, ...more] = project.images;
  const aside = more.length > 1 ? more.at(-1) : null;
  const band = aside ? more.slice(0, -1) : more;
  const links = (project.links ?? []).filter((l) => l.href);

  return (
    <Page id={project.id} label={project.category} meta={project.year}>
      <div className={s.intro}>
        <Stack gap={4}>
          <Numeral value={number} size="lg" />
          <Stack gap={1}>
            <Heading accent={project.title} />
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
        </Stack>
      </div>

      {hero && (
        <div className={s.hero}>
          <Figure {...hero} ratio={hero.ratio ?? "16 / 9"} />
        </div>
      )}

      {band.length > 0 && (
        <Bleed tint={project.tint}>
          <Stack gap={5}>
            {project.bandTitle && <Heading as="h3" size="md">{project.bandTitle}</Heading>}
            <div className={s.band}>
              {band.map((item, i) => (
                <Figure key={i} {...item} ratio={item.ratio ?? "4 / 5"} lifted />
              ))}
            </div>
          </Stack>
        </Bleed>
      )}

      <div className={`${s.story} ${aside ? "" : s.solo}`}>
        {aside && (
          <div className={s.aside}>
            <Figure {...aside} ratio={aside.ratio ?? "4 / 5"} lifted />
          </div>
        )}
        <Stack gap={5}>
          <FactList
            items={[
              { label: "Brief", value: project.brief },
              { label: "Process", value: project.process },
              { label: "Accessibility", value: project.accessibility },
              { label: "Outcome", value: project.outcome },
            ]}
            columns={1}
          />
          {project.details.length > 0 && (
            <Stack gap={2}>
              <Eyebrow accent>{project.detailsLabel || "Highlights"}</Eyebrow>
              <BulletList items={project.details} />
            </Stack>
          )}
        </Stack>
      </div>
    </Page>
  );
}
