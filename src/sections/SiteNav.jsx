import { useEffect, useRef, useState } from "react";
import { Icon } from "../ui";
import { contactLinks } from "./contactLinks";
import s from "./SiteNav.module.css";

const MORE = [
  { id: "about", label: "About", icon: "person" },
  { id: "approach", label: "Approach", icon: "compass" },
  { id: "skills", label: "Skills", icon: "grid" },
];
const pad = (n) => String(n).padStart(2, "0");

/** Small caps divider: "WORK ······ 7 PROJECTS". */
const SectionLabel = ({ children, meta }) => (
  <span className={s.label}>
    <span>{children}</span>
    {meta && <span>{meta}</span>}
  </span>
);

/** Copies the email address and announces it for screen readers. */
function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <>
      <button
        type="button"
        className={s.iconButton}
        onClick={() => navigator.clipboard?.writeText(email).then(() => setCopied(true), () => {})}
      >
        <Icon name={copied ? "check" : "copy"} />
        <span className="sr-only">{copied ? "Copied" : "Copy e-mail address"}</span>
      </button>
      <span className="sr-only" aria-live="polite">{copied ? "E-mail address copied" : ""}</span>
    </>
  );
}

/** Contact card contents: shown in the profile pop-up (desktop) and at the top of the phone menu. */
function Profile({ profile }) {
  const links = contactLinks(profile);
  const email = links.find((l) => l.key === "email");
  return (
    <div className={s.profile}>
      <div className={s.profileHead}>
        <span className={`${s.avatar} ${s.avatarLg}`} aria-hidden="true">{profile.name.charAt(0)}</span>
        <span>
          <span className={s.name}>{profile.name}</span>
          <span className={s.role}>{profile.role}</span>
          <span className={s.status}><span className={s.liveDot} aria-hidden="true" />{profile.availability}</span>
        </span>
      </div>
      <ul className={s.contactList}>
        {email && (
          <li className={s.contactRow}>
            <a href={email.href} className={s.row}>
              <Icon name="mail" /><span className={s.rowText}>{email.text}</span>
            </a>
            <CopyEmail email={profile.email} />
          </li>
        )}
        {links.filter((l) => l.external && l.key !== "website").map((l) => (
          <li key={l.key}>
            <a href={l.href} className={s.row} target="_blank" rel="noreferrer">
              <span className={s.rowText}>{l.label}</span>
              <Icon name="external" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
        {profile.resume && (
          <li>
            <a href={profile.resume} className={s.row} download>
              <span className={s.rowText}>Résumé (PDF)</span><Icon name="download" />
            </a>
          </li>
        )}
      </ul>
      <a href="#about" className={`${s.row} ${s.toTop}`}>
        <Icon name="arrowUp" /><span className={s.rowText}>Back to the top</span>
      </a>
    </div>
  );
}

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

/** About / Approach / Skills rows, then the "Get in touch" button. */
function More({ active, resume }) {
  return (
    <>
      <SectionLabel>More</SectionLabel>
      <ul className={s.more}>
        {MORE.map((pg) => (
          <li key={pg.id}>
            <a href={`#${pg.id}`} className={s.moreRow} aria-current={pg.id === active ? "location" : undefined}>
              <Icon name={pg.icon} /><span>{pg.label}</span>
            </a>
          </li>
        ))}
        {resume && (
          <li>
            <a href={resume} className={s.moreRow} download>
              <Icon name="download" /><span>Résumé (PDF)</span>
            </a>
          </li>
        )}
      </ul>
      <a href="#contact" className={s.cta} aria-current={active === "contact" ? "location" : undefined}>
        <Icon name="mail" /><span>Get in touch</span><Icon name="arrowRight" />
      </a>
    </>
  );
}

/**
 * Site navigation. Desktop: a quiet sidebar that is always visible; the name opens a contact card.
 * Phones: a slim top bar that tucks away while scrolling down, with a menu holding the same content.
 * active: id of the section being read. hidden: tuck the phone bar away.
 */
export default function SiteNav({ profile, outline, active, hidden = false }) {
  const menu = useRef(null);
  const card = useRef(null);
  const [cardOpen, setCardOpen] = useState(false);
  const openProject = outline.find((p) => p.parts.some((part) => part.id === active));

  useEffect(() => {
    const el = card.current;
    const onToggle = (e) => setCardOpen(e.newState === "open");
    el?.addEventListener("toggle", onToggle);
    return () => el?.removeEventListener("toggle", onToggle);
  }, []);

  const work = (
    <a href="#work" className={s.labelLink}>
      <SectionLabel meta={`${outline.length} projects`}>Work</SectionLabel>
    </a>
  );

  return (
    <>
      <aside className={s.sidebar} aria-label="Site">
        <button type="button" className={s.me} popoverTarget="profile-card" aria-expanded={cardOpen}>
          <span className={s.avatar} aria-hidden="true">{profile.name.charAt(0)}</span>
          <span className={s.meText}>
            <span className={s.name}>{profile.name}</span>
            <span className={s.status}>{profile.availability}</span>
          </span>
          <span className={s.chevron}><Icon name="chevronDown" /></span>
          <span className="sr-only">: contact details</span>
        </button>
        <div
          id="profile-card"
          ref={card}
          popover="auto"
          className={s.card}
          role="dialog"
          aria-label={`${profile.name}: contact details`}
          onClick={(e) => e.target.closest("a") && card.current.hidePopover()}
        >
          <Profile profile={profile} />
        </div>

        <nav aria-label="Projects" className={s.scroll}>
          {work}
          <Outline outline={outline} active={active} openId={openProject?.id} />
        </nav>
        <nav aria-label="More" className={s.foot}>
          <More active={active} resume={profile.resume} />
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
            <button type="button" className={s.menuButton} onClick={() => menu.current.close()}>Close</button>
          </div>
          <Profile profile={profile} />
          <nav aria-label="Projects">
            {work}
            <Outline outline={outline} active={active} openId={openProject?.id} />
          </nav>
          <nav aria-label="More" className={s.sheetFoot}>
            <More active={active} resume={profile.resume} />
          </nav>
        </div>
      </dialog>
    </>
  );
}
