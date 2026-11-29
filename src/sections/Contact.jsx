import { Page, Heading, Eyebrow, Text, Script, Grid, Stack } from "../ui";

export default function Contact({ profile }) {
  return (
    <Page label="Contact" meta={profile.location}>
      <Grid columns={2} gap={6} align="end">
        <Stack gap={1}>
          <Heading size="lg" accent="Thank" />
          <Script size={72}>you</Script>
        </Stack>
        <Stack gap={3}>
          <Stack gap={1}>
            <Eyebrow accent>E-mail</Eyebrow>
            <Text>{profile.email}</Text>
          </Stack>
          {profile.phone && (
            <Stack gap={1}>
              <Eyebrow accent>Phone</Eyebrow>
              <Text>{profile.phone}</Text>
            </Stack>
          )}
          {profile.website && (
            <Stack gap={1}>
              <Eyebrow accent>Web</Eyebrow>
              <Text>{profile.website}</Text>
            </Stack>
          )}
        </Stack>
      </Grid>
    </Page>
  );
}
