import { Link } from "react-router";
import { paths, tagLine } from "../features/projects";
import s from "./ProjectCard.module.css";

/**
 * Link to a project: its cover, whole, on the stone mount, then title, tags · date and summary.
 * sideways: on narrower screens (≤1100px) the cover sits beside the text instead of above it.
 */
export default function ProjectCard({ project: p, sideways = false, summary = true }) {
  const thumb = p.thumb ?? p.images[0]?.src;
  return (
    <Link to={paths.project(p.id)} className={`${s.card} ${sideways ? s.sideways : ""}`}>
      <span className={s.media}>
        {thumb && <img src={thumb} alt="" loading="lazy" />}
      </span>
      <span className={s.text}>
        <span className={s.title}>{p.title}</span>
        <span className={s.meta}>{[tagLine(p), p.year].filter(Boolean).join(" · ")}</span>
        {summary && p.description && <span className={s.summary}>{p.description}</span>}
      </span>
    </Link>
  );
}
