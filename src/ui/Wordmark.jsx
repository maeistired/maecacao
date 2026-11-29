import s from "./Wordmark.module.css";

/** Huge condensed display word (e.g. PORTFOLIO). */
export default function Wordmark({ children }) {
  return <h1 className={s.wordmark}>{children}</h1>;
}
