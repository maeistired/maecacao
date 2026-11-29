import s from "./Bleed.module.css";

/**
 * Full-width band that breaks out of the page column; content inside stays on the page grid.
 * `ink` sets the text colour inside (e.g. white on a dark tint).
 */
export default function Bleed({ id, tint, ink, children }) {
  const style = { ...(tint && { "--tint": tint }), ...(ink && { "--ink": ink, color: ink }) };
  return (
    <div id={id} className={s.bleed} style={style}>
      <div className={s.inner}>{children}</div>
    </div>
  );
}
