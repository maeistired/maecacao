import { useOutletContext } from "react-router";
import { Approach, Skills } from "../sections";
import { usePageTitle } from "../features/navigation";

export default function AboutPage() {
  const { approach, skills } = useOutletContext();
  usePageTitle("About");
  return (
    <>
      <Approach {...approach} headingAs="h1" />
      <Skills groups={skills} />
    </>
  );
}
