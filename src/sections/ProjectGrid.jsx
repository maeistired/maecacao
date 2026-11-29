import { Page, Heading, Text, Grid, Stack } from "../ui";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects = [], intro }) {
  return (
    <Page label="Work">
      <Stack gap={5}>
        <Grid columns={2} align="end">
          <Heading variant="serif" accent="Projects">Selected</Heading>
          {intro && <Text size="sm">{intro}</Text>}
        </Grid>
        <Grid columns={4} gap={4}>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              number={i + 1}
              title={p.title}
              category={p.category}
              image={p.images[0]}
              href={`#${p.id}`}
            />
          ))}
        </Grid>
      </Stack>
    </Page>
  );
}
