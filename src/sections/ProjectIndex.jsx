import { Link } from "react-router";
import { paths, tagLine } from "../features/projects";
import s from "./ProjectIndex.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Typographic list of projects; each row opens the project's page. Hovering or focusing a row shows
 * project.thumb (one complete piece, falling back to the first image) on a stone mount (project colours stay on the project's own page).
 * The image is never cropped.
 */
export default function ProjectIndex({ projects = [], label = "Projects" }) {
  return (
    <ol className={s.list} aria-label={label}>
      {projects.map((p, i) => {
        const thumb = p.thumb ?? p.images[0]?.src;
        return (
          <li key={p.id} className={s.row}>
            <Link to={paths.project(p.id)} className={s.link}>
              <span className={s.num} aria-hidden="true">{pad(i + 1)}</span>
              <span className={s.title}>{p.title}</span>
              <span className={s.meta}>{tagLine(p)}</span>
              <span className={`${s.meta} ${s.year}`}>{p.year}</span>
            </Link>
            {thumb && (
              <span className={s.preview} aria-hidden="true">
                <img src={thumb} alt="" loading="lazy" />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
