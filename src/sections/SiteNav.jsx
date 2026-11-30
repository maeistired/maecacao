import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useMatch } from "react-router";
import { Icon } from "../ui";
import { projectsIn, paths } from "../features/projects";
import s from "./SiteNav.module.css";

const CLOSE_DELAY = 140; // ms: lets the pointer travel from the link down into the menu

/**
 * A top-bar item with a menu: the label is a normal link to its page, the chevron beside it
 * opens the menu (it also opens on hover with a mouse). Escape closes it and returns focus.
 */
function MenuItem({ id, to, label, current, open, setOpen, children }) {
  const button = useRef(null);
  const timer = useRef(0);
  const isOpen = open === id;
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const enter = () => {
    if (!canHover()) return;
    clearTimeout(timer.current);
    setOpen(id);
  };
  const leave = () => {
    if (!canHover()) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen((o) => (o === id ? null : o)), CLOSE_DELAY);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <li
      className={s.item}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onKeyDown={(e) => {
        if (e.key === "Escape" && isOpen) {
          setOpen(null);
          button.current?.focus();
        }
      }}
    >
      <Link to={to} className={s.link} aria-current={current ? "page" : undefined}>{label}</Link>
      <button
        ref={button}
        type="button"
        className={`${s.chevron} ${isOpen ? s.chevronOpen : ""}`}
        aria-expanded={isOpen}
        aria-controls={`menu-${id}`}
        onClick={() => setOpen(isOpen ? null : id)}
      >
        <Icon name="chevronDown" />
        <span className="sr-only">{label} menu</span>
      </button>
      <div id={`menu-${id}`} className={s.panel} hidden={!isOpen}>
        {children}
      </div>
    </li>
  );
}

/** One row in a menu: title and, for work, how many projects it holds. */
function MenuRow({ to, title, count, end }) {
  // links to a part of a page (#…) are never "the current page"
  const L = to.includes("#") ? Link : NavLink;
  return (
    <L to={to} end={end} className={s.row}>
      <span className={s.rowTitle}>{title}</span>
      {count != null && <span className={s.rowCount}>{count}</span>}
    </L>
  );
}

/**
 * Site navigation: one bar at the top of every page.
 * The name and Home go home; Work and About open menus; Résumé opens the PDF; Contact jumps to the footer.
 * categories: the ones with projects. hidden: tuck the bar away while scrolling down.
 */
export default function SiteNav({ profile, categories = [], projects = [], hidden = false }) {
  const [open, setOpen] = useState(null);
  const bar = useRef(null);
  const location = useLocation();
  // project pages belong to Work too
  const workMatch = useMatch("/work/*");
  const projectMatch = useMatch("/projects/*");
  const aboutMatch = useMatch("/about");

  // close on navigation, and when clicking or tapping anywhere outside the bar
  useEffect(() => setOpen(null), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !bar.current?.contains(e.target) && setOpen(null);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <header ref={bar} className={`${s.bar} ${hidden && !open ? s.tucked : ""}`}>
      <div className={s.inner}>
        <Link to={paths.home} className={s.name}>{profile.name}</Link>
        <nav aria-label="Site">
          <ul className={s.links}>
            <li className={`${s.item} ${s.homeItem}`}>
              <NavLink to={paths.home} end className={`${s.link} ${s.plain}`}>Home</NavLink>
            </li>
            <MenuItem id="work" to={paths.work} label="Work" current={Boolean(workMatch || projectMatch)} open={open} setOpen={setOpen}>
              <MenuRow to={paths.work} end title="All work" count={projects.length} />
              <span className={s.divider} aria-hidden="true" />
              {categories.map((c) => (
                <MenuRow
                  key={c.id}
                  to={paths.category(c.id)}
                  title={c.title}
                  count={projectsIn(projects, c.id).length}
                />
              ))}
            </MenuItem>
            <MenuItem id="about" to={paths.about} label="About" current={Boolean(aboutMatch)} open={open} setOpen={setOpen}>
              <MenuRow to={`${paths.about}#about-me`} title="About me" />
              <MenuRow to={`${paths.about}#approach`} title="How I work" />
              <MenuRow to={`${paths.about}#skills`} title="Skills & tools" />
            </MenuItem>
            {profile.resume && (
              <li className={`${s.item} ${s.resumeItem}`}>
                <a href={profile.resume} className={`${s.link} ${s.plain}`} target="_blank" rel="noreferrer">
                  Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            )}
            <li className={s.item}>
              <a href="#contact" className={`${s.link} ${s.contact}`}>Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
