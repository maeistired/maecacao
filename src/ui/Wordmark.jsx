import s from "./Wordmark.module.css";

/** Huge condensed display word (e.g. PORTFOLIO). */
export default function Wordmark({ children, as: Tag = "p", ...props }) {
  return <Tag className={s.wordmark} {...props}>{children}</Tag>;
}
