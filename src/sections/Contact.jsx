import { Page, Heading, Eyebrow, Script, Grid, Stack } from "../ui";

const Line = ({ label, href, children }) => (
  <Stack gap={1}>
    <Eyebrow accent>{label}</Eyebrow>
    <a href={href}>{children}</a>
  </Stack>
);

/** Empty contact fields are not shown. */
export default function Contact({ profile }) {
  return (
    <Page id="contact" label="Contact" meta={profile.location}>
      <Grid columns={2} gap={6} align="end">
        <Stack gap={1}>
          <Heading size="lg" accent={<>Thank<span className="sr-only"> you</span></>} />
          <Script size={72} aria-hidden="true">you</Script>
        </Stack>
        <Stack gap={3}>
          {profile.email && <Line label="E-mail" href={`mailto:${profile.email}`}>{profile.email}</Line>}
          {profile.phone && <Line label="Phone" href={`tel:${profile.phone}`}>{profile.phone}</Line>}
          {profile.linkedin && <Line label="LinkedIn" href={`https://${profile.linkedin}`}>{profile.linkedin}</Line>}
          {profile.instagram && <Line label="Instagram" href={`https://instagram.com/${profile.instagram}`}>@{profile.instagram}</Line>}
          {profile.website && <Line label="Web" href={`https://${profile.website}`}>{profile.website}</Line>}
        </Stack>
      </Grid>
    </Page>
  );
}
