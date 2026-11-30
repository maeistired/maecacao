import { useOutletContext } from "react-router";
import { Hero, FeaturedWork, Approach } from "../sections";
import { usePageTitle } from "../features/navigation";
import { paths } from "../features/projects";

export default function HomePage() {
  const { profile, approach, projects, categories } = useOutletContext();
  usePageTitle("");
  return (
    <>
      <Hero profile={profile} />
      <FeaturedWork categories={categories} projects={projects} />
      <Approach {...approach} brief moreTo={paths.about} />
    </>
  );
}
