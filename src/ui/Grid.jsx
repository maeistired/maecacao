import s from "./Grid.module.css";

/**
 * Responsive column grid.
 * columns: desktop · tablet (≤1024px, default up to 2) · mobile (≤640px, default 1)
 */
export default function Grid({ columns = 2, tablet = Math.min(columns, 2), mobile = 1, gap = 4, align = "start", children }) {
  return (
    <div
      className={s.grid}
      style={{ "--cols": columns, "--cols-md": tablet, "--cols-sm": mobile, gap: `var(--space-${gap})`, alignItems: align }}
    >
      {children}
    </div>
  );
}
