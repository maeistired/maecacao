import { useOutletContext, useParams } from "react-router";
import { Page, Heading, Text, Grid, Stack } from "../ui";
import { ProjectIndex, CategoryTabs, BusinessShowcase } from "../sections";
import { usePageTitle } from "../features/navigation";
import { projectsIn } from "../features/projects";
import NotFoundPage from "./NotFoundPage";

/** /work lists every project; /work/:categoryId narrows to one category (or shows the business showcase). */
export default function WorkPage() {
  const { categoryId } = useParams();
  const { projects, categories } = useOutletContext();
  const category = categoryId ? categories.find((c) => c.id === categoryId) : null;
  usePageTitle(category ? category.title : "Work");
  if (categoryId && !category) return <NotFoundPage />;

  const list = category ? projectsIn(projects, category.id) : projects;
  const showcase = category?.kind === "showcase";

  return (
    <Page id="work" label="Work" meta={`${list.length} ${list.length === 1 ? "project" : "projects"}`}>
      <Stack gap={5}>
        <Grid columns={2} align="end">
          {category ? (
            <Heading as="h1" variant="serif" accent={category.title} />
          ) : (
            <Heading as="h1" variant="serif" accent="Work">All</Heading>
          )}
          <Text size="sm">{category ? category.blurb : "Every project. Choose an area to narrow the list."}</Text>
        </Grid>
        <CategoryTabs categories={categories} projects={projects} />
        {showcase ? (
          <BusinessShowcase category={category} projects={list} />
        ) : (
          <ProjectIndex projects={list} label={category ? `${category.title} projects` : "All projects"} />
        )}
      </Stack>
    </Page>
  );
}
