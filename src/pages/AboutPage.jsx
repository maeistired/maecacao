import { useOutletContext } from "react-router";
import { AboutMe, Approach, Skills, ProjectFeature } from "../sections";
import { usePageTitle } from "../features/navigation";

export default function AboutPage() {
  const { about, approach, skills, projects } = useOutletContext();
  const site = projects.find((p) => p.id === "maecacao-site"); // the case study for this site and its brand
  usePageTitle("About");
  return (
    <>
      <AboutMe {...about} />
      <Approach {...approach} />
      <Skills groups={skills} />
      {site && <ProjectFeature project={site} headingAs="h2" pageLink />}
    </>
  );
}
