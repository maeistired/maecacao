import s from "./ListRow.module.css";

/** One row: leading slot, title/subtitle, trailing actions. */
export default function ListRow({ leading, title, subtitle, actions }) {
  return (
    <div className={s.row}>
      {leading}
      <div className={s.text}>
        <strong className={s.title}>{title}</strong>
        {subtitle && <span className={s.subtitle}>{subtitle}</span>}
      </div>
      <div className={s.actions}>{actions}</div>
    </div>
  );
}
