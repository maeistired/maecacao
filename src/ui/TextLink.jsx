import { Link } from "react-router";
import Icon from "./Icon";
import s from "./TextLink.module.css";

/**
 * Underlined arrow link.
 * to: a page on this site (router link, → arrow). href: a file or another site (↗ arrow);
 * external sites open in a new tab and say so to screen readers.
 */
export default function TextLink({ href, to, children, external = /^https?:/.test(href ?? "") }) {
  if (to) {
    return (
      <Link className={s.link} to={to}>
        {children}
        <span className={s.icon}><Icon name="arrowRight" /></span>
      </Link>
    );
  }
  return (
    <a className={s.link} href={href} {...(external && { target: "_blank", rel: "noreferrer" })}>
      {children}
      <span aria-hidden="true"> ↗</span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
