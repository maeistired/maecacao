import { Page, Heading, Numeral, Grid, Stack, Text } from "../ui";

/** Table of contents. items: [{ title, subtitle?, href? }] */
export default function IndexSection({ title = "Index", items = [] }) {
  return (
    <Page label="Contents">
      <Stack gap={5}>
        <Heading accent={title} />
        <Grid columns={3} gap={5}>
          {items.map((item, i) => (
            <a key={item.href ?? i} href={item.href} style={{ color: "inherit", textDecoration: "none" }}>
              <Stack gap={1}>
                <Numeral value={i + 1} size="sm" />
                <strong>{item.title}</strong>
                {item.subtitle && <Text size="sm">{item.subtitle}</Text>}
              </Stack>
            </a>
          ))}
        </Grid>
      </Stack>
    </Page>
  );
}
