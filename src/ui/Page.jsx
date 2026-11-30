import s from "./Page.module.css";

/**
 * Slide/spread wrapper with the small running header seen in the templates.
 * tone: "light" | "mid" | "dark" puts the section on its own full-width band of colour,
 * so it is clear where one section ends and the next begins (colours in Page.module.css).
 */
export default function Page({ label, meta, children, id, className = "", tone }) {
  const inner = (
    <>
      {(label || meta) && (
        <header className={s.header}>
          <span>{label}</span>
          <span>{meta}</span>
        </header>
      )}
      {children}
    </>
  );
  if (!tone) {
    return <section className={`${s.page} ${className}`} id={id}>{inner}</section>;
  }
  return (
    <section className={`${s.band} ${s[tone]}`} id={id}>
      <div className={`${s.page} ${className}`}>{inner}</div>
    </section>
  );
}
