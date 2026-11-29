import s from "./Page.module.css";

/** Slide/spread wrapper with the small running header seen in the templates. */
export default function Page({ label, meta, children, id }) {
  return (
    <section className={s.page} id={id}>
      {(label || meta) && (
        <header className={s.header}>
          <span>{label}</span>
          <span>{meta}</span>
        </header>
      )}
      {children}
    </section>
  );
}
