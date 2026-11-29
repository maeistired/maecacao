import { useRef } from "react";
import s from "./SiteNav.module.css";

const PAGES = [
  { id: "about", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
const pad = (n) => String(n).padStart(2, "0");

/** Project list with the open project's parts nested underneath, like a thread. */
function Outline({ outline, active, openId }) {
  return (
    <ol className={s.projects}>
      {outline.map((p) => {
        const open = p.id === openId;
        return (
          <li key={p.id}>
            <a href={`#${p.id}`} className={`${s.project} ${open ? s.open : ""}`} aria-current={open ? "true" : undefined}>
              <span className={s.num} aria-hidden="true">{pad(p.number)}</span>
              <span className={s.title}>{p.title}</span>
              {p.tint && <span className={s.dot} style={{ background: p.tint }} aria-hidden="true" />}
            </a>
            {open && (
              <ol className={s.parts}>
                {p.parts.map((part) => (
                  <li key={part.id}>
                    <a href={`#${part.id}`} className={s.part} aria-current={part.id === active ? "location" : undefined}>
                      {part.label}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Pages({ active, resume }) {
  return (
    <ul className={s.pages}>
      {PAGES.map((pg) => (
        <li key={pg.id}>
          <a href={`#${pg.id}`} aria-current={pg.id === active ? "location" : undefined}>{pg.label}</a>
        </li>
      ))}
      {resume && (
        <li className={s.resume}>
          <a href={resume} download>Résumé (PDF)</a>
        </li>
      )}
    </ul>
  );
}

/**
 * Site navigation. Desktop: a quiet sidebar that is always visible. Phones: a slim top bar
 * that tucks away while scrolling down, with a menu that opens the same outline.
 * active: id of the section being read. hidden: tuck the phone bar away.
 */
export default function SiteNav({ profile, outline, active, hidden = false }) {
  const menu = useRef(null);
  const openProject = outline.find((p) => p.parts.some((part) => part.id === active));
  const label = (
    <span className={s.label}>
      <span>Work</span>
      <span>{outline.length} projects</span>
    </span>
  );

  return (
    <>
      <aside className={s.sidebar} aria-label="Site">
        <a href="#about" className={s.me}>
          <span className={s.avatar} aria-hidden="true">{profile.name.charAt(0)}</span>
          <span>
            <span className={s.name}>{profile.name}</span>
            <span className={s.status}>{profile.availability}</span>
          </span>
        </a>
        <nav aria-label="Projects" className={s.scroll}>
          <a href="#work" className={s.labelLink}>{label}</a>
          <Outline outline={outline} active={active} openId={openProject?.id} />
        </nav>
        <nav aria-label="Pages" className={s.foot}>
          <Pages active={active} resume={profile.resume} />
        </nav>
      </aside>

      <div className={`${s.bar} ${hidden ? s.tucked : ""}`}>
        <a href="#about" className={s.barName}>{profile.name}</a>
        {openProject && (
          <span className={s.chapter}>
            <b>{pad(openProject.number)}</b> / {pad(outline.length)}
            <span className="sr-only">: {openProject.title}</span>
          </span>
        )}
        <button type="button" className={s.menuButton} aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          Menu
        </button>
      </div>

      <dialog
        ref={menu}
        className={s.sheet}
        aria-label="Menu"
        onClick={(e) => {
          // close after choosing a link, or when tapping the backdrop
          if (e.target.closest("a") || e.target === e.currentTarget) menu.current.close();
        }}
      >
        <div className={s.sheetInner}>
          <div className={s.sheetHead}>
            <span className={s.name}>{profile.name}</span>
            <button type="button" className={s.menuButton} onClick={() => menu.current.close()}>Close</button>
          </div>
          <nav aria-label="Projects">
            <a href="#work" className={s.labelLink}>{label}</a>
            <Outline outline={outline} active={active} openId={openProject?.id} />
          </nav>
          <nav aria-label="Pages" className={s.foot}>
            <Pages active={active} resume={profile.resume} />
          </nav>
        </div>
      </dialog>
    </>
  );
}
