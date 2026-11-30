import { useOutletContext } from "react-router";
import { AboutMe, Approach, Skills } from "../sections";
import { usePageTitle } from "../features/navigation";

export default function AboutPage() {
  const { about, approach, skills } = useOutletContext();
  usePageTitle("About");
  return (
    <>
      <AboutMe {...about} />
      <Approach {...approach} />
      <Skills groups={skills} />
    </>
  );
}
