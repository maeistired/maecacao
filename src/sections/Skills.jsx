import { Page, Heading, Grid, Stack, Eyebrow, BulletList } from "../ui";

/** groups: [{ title, items: string[] }] */
export default function Skills({ groups = [], tone }) {
  return (
    <Page id="skills" label="Skills" tone={tone}>
      <Stack gap={5}>
        <Heading variant="serif" accent="Tools">Skills &amp;</Heading>
        <Grid columns={3} gap={5}>
          {groups.map((g) => (
            <Stack key={g.title} gap={2}>
              <Eyebrow accent>{g.title}</Eyebrow>
              <BulletList items={g.items} />
            </Stack>
          ))}
        </Grid>
      </Stack>
    </Page>
  );
}
