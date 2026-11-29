import { Page, Heading, Text, Grid, Stack, FactList } from "../ui";

/** Statement + practices. items: [{ title, text }] */
export default function Approach({ title, accent, statement, items = [] }) {
  return (
    <Page id="approach" label="Approach">
      <Grid columns={2} gap={6}>
        <Stack gap={4}>
          <Heading variant="serif" accent={accent}>{title}</Heading>
          <Text size="lg">{statement}</Text>
        </Stack>
        <FactList items={items.map((i) => ({ label: i.title, value: i.text }))} />
      </Grid>
    </Page>
  );
}
