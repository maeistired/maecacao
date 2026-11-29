import s from "./Panel.module.css";

/** Fixed side drawer. Purely visual; open/close is controlled by the parent. */
export default function Panel({ open, title, actions, children }) {
  return (
    <aside className={`${s.panel} ${open ? s.open : ""}`} inert={!open} role="dialog" aria-label={title}>
      <header className={s.header}>
        <strong>{title}</strong>
        <div>{actions}</div>
      </header>
      <div className={s.body}>{children}</div>
    </aside>
  );
}
