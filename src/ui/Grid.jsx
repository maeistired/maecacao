import s from "./Grid.module.css";

/** Responsive column grid. `columns` collapses to 1 on small screens. */
export default function Grid({ columns = 2, gap = 4, align = "start", children }) {
  return (
    <div
      className={s.grid}
      style={{ "--cols": columns, "--cols-sm": columns >= 3 ? 2 : 1, gap: `var(--space-${gap})`, alignItems: align }}
    >
      {children}
    </div>
  );
}
