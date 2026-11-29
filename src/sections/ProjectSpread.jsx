import { Page, Heading, Eyebrow, Text, BulletList, ImageFrame, Numeral, Stack } from "../ui";
import s from "./ProjectSpread.module.css";

/** Full project page: text column + image collage. `reverse` flips the sides. */
export default function ProjectSpread({ project, number, reverse = false }) {
  const [lead, ...rest] = project.images;
  return (
    <Page id={project.id} label={project.category} meta={project.year}>
      <div className={`${s.spread} ${reverse ? s.reverse : ""}`}>
        <Stack gap={4}>
          <Numeral value={number} size="lg" />
          <Heading accent={project.title} />
          <Eyebrow accent>Project details</Eyebrow>
          <Text>{project.description}</Text>
          <BulletList items={project.details} />
        </Stack>
        <div className={s.collage}>
          <div className={s.lead}>
            <ImageFrame src={lead} alt={project.title} ratio="4 / 3" grayscale />
          </div>
          {rest.slice(0, 4).map((src, i) => (
            <ImageFrame key={i} src={src} alt="" ratio="1 / 1" grayscale />
          ))}
        </div>
      </div>
    </Page>
  );
}
