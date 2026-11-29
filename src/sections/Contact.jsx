import { Page, Heading, Eyebrow, Script, Grid, Stack } from "../ui";
import { contactLinks } from "./contactLinks";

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
          {contactLinks(profile).map((l) => (
            <Stack key={l.key} gap={1}>
              <Eyebrow accent>{l.label}</Eyebrow>
              <a href={l.href}>{l.text}</a>
            </Stack>
          ))}
        </Stack>
      </Grid>
    </Page>
  );
}
