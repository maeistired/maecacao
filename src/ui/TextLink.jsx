import s from "./TextLink.module.css";

/** Underlined arrow link. External links open in a new tab and say so to screen readers. */
export default function TextLink({ href, children, external = /^https?:/.test(href ?? "") }) {
  return (
    <a className={s.link} href={href} {...(external && { target: "_blank", rel: "noreferrer" })}>
      {children}
      <span aria-hidden="true"> ↗</span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
