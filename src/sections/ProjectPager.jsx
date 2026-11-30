import { Link } from "react-router";
import { Icon, TextLink } from "../ui";
import { paths } from "../features/projects";
import s from "./ProjectPager.module.css";

/** Previous / next project in the same category, then a way back to the whole category. */
export default function ProjectPager({ prev, next, category }) {
  return (
    <nav className={s.pager} aria-label={category ? `More in ${category.title}` : "More projects"}>
      {(prev || next) && <div className={s.links}>
        {prev ? (
          <Link to={paths.project(prev.id)} className={s.link} rel="prev">
            <span className={s.dir}><Icon name="arrowLeft" /> Previous</span>
            <span className={s.title}>{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link to={paths.project(next.id)} className={`${s.link} ${s.next}`} rel="next">
            <span className={s.dir}>Next <Icon name="arrowRight" /></span>
            <span className={s.title}>{next.title}</span>
          </Link>
        )}
      </div>}
      {category && <TextLink to={paths.category(category.id)}>All of {category.title}</TextLink>}
    </nav>
  );
}
