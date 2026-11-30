import { Page, Heading, Text, Stack, TextLink } from "../ui";
import { usePageTitle } from "../features/navigation";
import { paths } from "../features/projects";

export default function NotFoundPage() {
  usePageTitle("Page not found");
  return (
    <Page id="not-found" label="404">
      <Stack gap={4}>
        <Heading as="h1" variant="serif" size="lg" accent="found">Page not</Heading>
        <Text>This page may have moved when the site was reorganised. All projects are on the Work page.</Text>
        <Stack gap={2}>
          <TextLink to={paths.work}>See all work</TextLink>
          <TextLink to={paths.home}>Back to the home page</TextLink>
        </Stack>
      </Stack>
    </Page>
  );
}
