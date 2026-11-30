import { Link, useOutletContext, useParams } from "react-router";
import { ProjectFeature, ProjectPager } from "../sections";
import { usePageTitle } from "../features/navigation";
import { homeCategory, neighbours, projectsIn, paths } from "../features/projects";
import NotFoundPage from "./NotFoundPage";
import s from "./ProjectPage.module.css";

export default function ProjectPage() {
  const { projectId } = useParams();
  const { projects, allCategories } = useOutletContext();
  const project = projects.find((p) => p.id === projectId);
  usePageTitle(project?.title ?? "Page not found");
  if (!project) return <NotFoundPage />;

  const home = homeCategory(project, allCategories);
  const siblings = home ? projectsIn(projects, home.id) : projects;
  const { prev, next } = neighbours(project, projects, allCategories);

  return (
    <>
      <nav aria-label="Breadcrumb" className={s.crumbs}>
        <ol>
          <li><Link to={paths.work}>Work</Link></li>
          {home && <li><Link to={paths.category(home.id)}>{home.title}</Link></li>}
          <li><span aria-current="page">{project.title}</span></li>
        </ol>
      </nav>
      <ProjectFeature project={project} number={siblings.indexOf(project) + 1} />
      <ProjectPager prev={prev} next={next} category={home} />
    </>
  );
}
