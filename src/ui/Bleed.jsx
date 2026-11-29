import s from "./Bleed.module.css";

/** Full-width band that breaks out of the page column; content inside stays on the page grid. */
export default function Bleed({ tint, children }) {
  return (
    <div className={s.bleed} style={tint ? { "--tint": tint } : undefined}>
      <div className={s.inner}>{children}</div>
    </div>
  );
}
