import { NavLink } from "react-router";
import { projectsIn, paths } from "../features/projects";
import s from "./CategoryTabs.module.css";

/** Links to All work and each category, with counts. Real links, so each filter has its own address. */
export default function CategoryTabs({ categories, projects }) {
  const tabs = [
    { to: paths.work, label: "All", count: projects.length, end: true },
    ...categories.map((c) => ({ to: paths.category(c.id), label: c.title, count: projectsIn(projects, c.id).length })),
  ];
  return (
    <nav aria-label="Project categories" className={s.wrap}>
      <ul className={s.tabs}>
        {tabs.map((t) => (
          <li key={t.to}>
            <NavLink to={t.to} end={t.end} className={s.tab} preventScrollReset>
              <span>{t.label}</span>
              <span className={s.count}>{t.count}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
